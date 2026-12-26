(() => {
  const launcher = document.getElementById('azam-chat-launcher');
  const panel = document.getElementById('azam-chat-panel');
  const close = document.getElementById('azam-chat-close');
  const form = document.getElementById('azam-chat-form');
  const input = document.getElementById('azam-chat-input');
  const send = document.getElementById('azam-chat-send');
  const messagesEl = document.getElementById('azam-chat-messages');
  const suggestions = document.getElementById('azam-chat-suggestions');
  if (!launcher || !panel || !form) return;

  const history = [];
  let busy = false;

  function setOpen(open) {
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', String(!open));
    launcher.setAttribute('aria-expanded', String(open));
    if (open) window.setTimeout(() => input.focus(), 100);
  }
  function addMessage(role, text, extraClass = '') {
    const row = document.createElement('div');
    row.className = `azam-chat-message ${role} ${extraClass}`.trim();
    const bubble = document.createElement('div');
    bubble.className = 'azam-chat-bubble';
    bubble.textContent = text;
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return row;
  }
  function resizeInput() {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 100)}px`;
  }
  async function ask(question) {
    const message = question.trim();
    if (!message || busy) return;
    busy = true;
    send.disabled = true;
    input.disabled = true;
    suggestions.hidden = true;
    addMessage('user', message);
    const pending = addMessage('assistant', 'Thinking...', 'pending');
    history.push({ role: 'user', content: message });
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: history.slice(-8) })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
      const reply = typeof data.reply === 'string' && data.reply.trim()
        ? data.reply.trim()
        : 'I could not generate a response. Please try again.';
      pending.querySelector('.azam-chat-bubble').textContent = reply;
      pending.classList.remove('pending');
      history.push({ role: 'assistant', content: reply });
      if (history.length > 10) history.splice(0, history.length - 10);
    } catch (error) {
      pending.querySelector('.azam-chat-bubble').textContent = error.message.includes('Failed to fetch')
        ? 'I cannot reach the chat service right now. Please try again shortly.'
        : error.message;
      pending.classList.remove('pending');
      history.pop();
    } finally {
      busy = false;
      send.disabled = false;
      input.disabled = false;
      input.value = '';
      resizeInput();
      input.focus();
    }
  }

  launcher.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
  close.addEventListener('click', () => setOpen(false));
  form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); });
  input.addEventListener('input', resizeInput);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); }
  });
  suggestions.addEventListener('click', event => {
    const button = event.target.closest('button[data-prompt]');
    if (button) ask(button.dataset.prompt);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.classList.contains('open')) setOpen(false);
  });
})();
