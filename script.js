const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));document.querySelector('#year').textContent=new Date().getFullYear();
const stageData={
source:{name:'PROFILE',title:'Azam Ansari | Senior Associate DevOps Engineer',copy:'I bring 7+ years of experience across cloud infrastructure, DevOps, platform operations and security. At Synechron, I support enterprise GCP environments and global engineering teams across AMER, EMEA and APAC.',tags:['Synechron','7+ years','AMER · EMEA · APAC']},
build:{name:'CLOUD PLATFORM',title:'GCP infrastructure and Kubernetes',copy:'My platform work centres on GCP and GKE: cluster lifecycle operations, upgrades, IAM governance, network controls and supporting production workloads with a focus on availability and controlled change.',tags:['GCP','GKE','IAM governance','Network controls']},
iac:{name:'INFRASTRUCTURE AUTOMATION',title:'Repeatable infrastructure with Terraform',copy:'I build and maintain reusable Terraform modules and use Terragrunt to standardize infrastructure provisioning. The goal is consistent environments, reviewed plans, controlled applies and less one-off configuration.',tags:['Terraform','Terragrunt','Reusable modules','GitLab CI/CD']},
secure:{name:'CLOUD SECURITY',title:'Security integrated into platform operations',copy:'I have worked with Wiz CNAPP for cloud posture and vulnerability remediation, Cyderes security integrations and SentinelOne protection for Kubernetes workloads and endpoints. Focused remediation and stronger baselines contributed to up to 50% reduction in critical and high-severity vulnerabilities.',tags:['Wiz CNAPP','Cyderes','SentinelOne','Vulnerability remediation']},
runtime:{name:'PRODUCTION OPERATIONS',title:'Operate, troubleshoot and recover production',copy:'I support production Kubernetes environments through upgrades, incident triage, service-health validation, observability and root-cause analysis. I prioritize evidence-led troubleshooting, reversible mitigations and clear operational communication.',tags:['Kubernetes','Incident response','RCA','Prometheus / Grafana','Catchpoint']},
observe:{name:'CAREER IMPACT',title:'Secure platforms. Measurable outcomes.',copy:'My experience spans cloud platform engineering, DevSecOps and data-platform security patterns, including Snowflake RBAC and RSA key-pair authentication, plus exposure to DataRobot in a data and AI ecosystem.',tags:['30+ GCP projects supported','Up to 50% fewer critical/high findings','Snowflake RBAC','DataRobot ecosystem']}
};
const nodes=[...document.querySelectorAll('.pipe-node')];
function setStage(key){
 const d=stageData[key];if(!d)return;
 nodes.forEach(n=>n.classList.toggle('active',n.dataset.stage===key));
 document.querySelector('#stage-index').textContent='CHAPTER '+String(nodes.findIndex(n=>n.dataset.stage===key)+1).padStart(2,'0')+' / '+d.name;
 document.querySelector('#stage-title').textContent=d.title;
 document.querySelector('#stage-copy').textContent=d.copy;
 document.querySelector('#stage-tags').innerHTML=d.tags.map(t=>`<span>${t}</span>`).join('');
}
nodes.forEach(n=>n.addEventListener('click',()=>setStage(n.dataset.stage)));
let profileTimer=null;
function playProfile(){
 let i=0;if(profileTimer)clearInterval(profileTimer);
 const run=()=>{setStage(nodes[i].dataset.stage);i++;if(i>=nodes.length){clearInterval(profileTimer);profileTimer=null;}};
 run();profileTimer=setInterval(run,2600);
}
document.querySelector('#replay')?.addEventListener('click',playProfile);
playProfile();
const incidents={
detect:{phase:'DETECTION',title:'Establish impact before touching the system.',copy:'Confirm the alert, affected service, region, customer impact and start time. Compare service-level indicators with recent deployments and infrastructure changes.',cmd:'kubectl get pods -A\\nkubectl get events -A --sort-by=.lastTimestamp\\nkubectl top nodes',guard:'Do not restart pods blindly. Preserve evidence and establish scope first.'},
triage:{phase:'TECHNICAL TRIAGE',title:'Isolate the failing layer.',copy:'Check application health, pod state, node pressure, service endpoints, DNS, network policy, IAM and dependent services. Follow the request path and compare healthy versus unhealthy workloads.',cmd:'kubectl describe pod <pod> -n <namespace>\\nkubectl logs <pod> -n <namespace> --previous\\nkubectl get svc,endpoints -n <namespace>\\ndf -h && free -m && top',guard:'Use read-only diagnostics first. Capture events, logs and resource signals before making changes.'},
mitigate:{phase:'SAFE MITIGATION',title:'Restore service with a reversible change.',copy:'Choose mitigation based on evidence: rollback a bad release, scale a constrained workload, shift traffic or restore a dependency. Make one controlled change at a time and validate user-facing health.',cmd:'kubectl rollout history deployment/<name> -n <ns>\\nkubectl rollout undo deployment/<name> -n <ns>\\nkubectl rollout status deployment/<name> -n <ns>',guard:'Confirm the rollback target, communicate impact and verify recovery through service-level signals.'},
root:{phase:'ROOT CAUSE ANALYSIS',title:'Separate the trigger from contributing factors.',copy:'Correlate timestamps across deployment history, Kubernetes events, application logs, resource saturation, network changes and security findings. Explain why controls did not prevent or detect the failure earlier.',cmd:'kubectl get events -A --sort-by=.lastTimestamp\\nkubectl describe node <node>\\njournalctl -u <service> --since \"30 min ago\"\\ngit log --oneline -n 10',guard:'Do not stop at the first visible error. Build a timeline and validate the causal chain.'},
prevent:{phase:'PREVENT RECURRENCE',title:'Turn the incident into an engineering improvement.',copy:'Track corrective actions with owners and due dates. Add regression tests, actionable alerts, safer rollout checks, infrastructure fixes and runbook updates. Review whether the same failure mode exists elsewhere.',cmd:'terraform plan\\nkubectl diff -f ./manifests/\\ngit diff --check\\n# Add regression checks and alert validation',guard:'A postmortem is not complete until preventive actions are tracked and verified.'}
};
const incidentButtons=[...document.querySelectorAll('.incident-step')];function setIncident(key){const d=incidents[key];if(!d)return;incidentButtons.forEach(b=>b.classList.toggle('active',b.dataset.incident===key));document.querySelector('#incident-phase').textContent='PHASE '+String(incidentButtons.findIndex(b=>b.dataset.incident===key)+1).padStart(2,'0')+' / '+d.phase;document.querySelector('#incident-title').textContent=d.title;document.querySelector('#incident-copy').textContent=d.copy;document.querySelector('#incident-command').textContent=d.cmd;document.querySelector('#incident-guardrail').textContent=d.guard;}incidentButtons.forEach(b=>b.addEventListener('click',()=>setIncident(b.dataset.incident)));document.querySelector('#copy-command')?.addEventListener('click',async()=>{const text=document.querySelector('#incident-command').textContent;const button=document.querySelector('#copy-command');try{await navigator.clipboard.writeText(text);button.textContent='Copied';setTimeout(()=>button.textContent='Copy commands',1500)}catch{button.textContent='Select commands';}});
const revealTargets=[...document.querySelectorAll('.section,.ecosystem-card,.security-card,.career-item,.credential,.ops-principle,.architecture-shell')];
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');io.unobserve(entry.target);}
  }),{threshold:.1,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach((el,index)=>{
    el.classList.add('reveal');
    const siblings=[...el.parentElement.children].filter(node=>node.matches('.ecosystem-card,.security-card,.credential,.career-item'));
    const siblingIndex=siblings.indexOf(el);
    if(siblingIndex>=0) el.style.setProperty('--reveal-delay',`${Math.min(siblingIndex*100,300)}ms`);
    if(el.classList.contains('career-item') || el.classList.contains('section')) el.classList.add(index%2?'from-right':'from-left');
    io.observe(el);
  });
}else{revealTargets.forEach(el=>el.classList.add('visible'));}

// Subtle pointer tilt: disabled on touch devices and for reduced-motion users.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.querySelectorAll('.ecosystem-card,.security-card').forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const rect=card.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      card.style.transform=`perspective(700px) rotateY(${x*4}deg) rotateX(${-y*4}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });
}


// Keep the top reading indicator synchronized with page scroll.
const updatePageProgress = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  document.documentElement.style.setProperty('--page-progress', progress);
};
updatePageProgress();
window.addEventListener('scroll', updatePageProgress, { passive: true });
window.addEventListener('resize', updatePageProgress);


/* Scroll storytelling: reveal content progressively as visitors move down the page. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll(
    'main section, .hero-main, .hero-portrait-wrap, .hero-facts, .architecture-shell, ' +
    '.pipe-node, .ecosystem-card, .security-card, .career-card, .credential-card, ' +
    '.skill-group, .incident-board, .incident-step, .contact-card, .contact-panel'
  );

  revealTargets.forEach((el, index) => {
    el.classList.add('reveal-on-scroll');
    if (el.matches('.hero-main')) el.classList.add('reveal-left');
    if (el.matches('.hero-portrait-wrap')) el.classList.add('reveal-right');
    if (el.matches('.pipe-node, .ecosystem-card, .security-card, .skill-group, .incident-step')) {
      el.classList.add('reveal-scale');
    }
    el.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 75}ms`);
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    revealTargets.forEach(el => revealObserver.observe(el));
  }

  // Pointer-following ambient light on desktop.
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let pointerFrame = 0;
    window.addEventListener('pointermove', event => {
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
        document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
        pointerFrame = 0;
      });
    }, { passive: true });

    // Subtle 3D card tilt, reset cleanly when the pointer leaves.
    document.querySelectorAll(
      '.ecosystem-card, .security-card, .career-card, .credential-card, .contact-card, .architecture-shell, .incident-board'
    ).forEach(card => {
      card.classList.add('tilt-card');
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - .5) * 4;
        const rotateX = (.5 - y) * 4;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    // Small magnetic response for primary calls to action.
    document.querySelectorAll('.btn-primary, .nav-contact').forEach(button => {
      button.addEventListener('pointermove', event => {
        const rect = button.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) * .07;
        const dy = (event.clientY - rect.top - rect.height / 2) * .10;
        button.style.translate = `${dx}px ${dy}px`;
      });
      button.addEventListener('pointerleave', () => { button.style.translate = ''; });
    });
  }
})();
