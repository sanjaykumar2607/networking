/* Sanjay Kumar — new-interface portfolio renderer
   All content comes verbatim from src/js/data.js (exported from the GitHub repo). */
(() => {
  'use strict';
  const P = window.PORTFOLIO;
  P.labs=P.labs.map(l=>({...l,...labs.find(v=>v.id===l.id),category:l.category}))
  P.securityGalleries['traffic-analysis']=P.securityGalleries['traffic-analysis'].filter(g=>/network-topology|protocol-analysis|wireshark-packet/.test(g.src))
  for(const group of Object.values(P.securityGalleries))group.splice(0,group.length,...group.filter(g=>!g.src.includes('project-thumbnail')))
  P.cybersecurityProjects[0].points=['Reviewed captured lab traffic','Compared TCP, UDP, DNS, ARP and ICMP records']
  
  const RESUME_URL = P.profile.resume.file;
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let modalState=null,lastFocus;
  const DETAILS = Object.assign({}, window.DETAILS_CORE || {}, window.DETAILS_MORE || {});
function projectModalHTML(p,items){
 const d=DETAILS[p.id],index=items.indexOf(p),planned=p.status==='planned',academic=p.kind==='academic',net=p.kind==='networking',traffic=p.id==='traffic-analysis'
 const group=P.networkingLevels.find(l=>l.level===p.level)?.name||p.kindLabel
 const category=['Network Services','Switching','Campus Design','NAT / PAT','Dynamic Routing','High Availability','IPv6','BGP','MPLS','WAN / LAN','Access Control','VPN','Network Security','Monitoring','Automation','Wireless LAN','Cloud Networking','Quality of Service','Voice over IP'][network.indexOf(p)]
 const serial=String(index+1).padStart(2,'0')
 const meta=net?category:(academic?(index?'Deep Learning':'Machine Learning'):traffic?'Packet Analysis':'Security Monitoring')
 const section=(title,inner)=>'<section class="study"><h3>'+esc(title)+'</h3>'+inner+'</section>'
 const prose=t=>'<div class="copybox">'+esc(t)+'</div>'
 const checks=arr=>'<div class="criteria">'+arr.map(t=>'<p><span>'+(planned?'○':'✓')+'</span>'+esc(t)+'</p>').join('')+'</div>'
 const pills=a=>'<div class="tech">'+[...new Set(a.filter(Boolean))].map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'
 const ids=atlas[p.id][0].split(/[|,]/).length
 const tags=[...(p.technologies||[]),...(d.protocols||[]),...(d.tools||[])]
 let html='<div class="studyInner"><div class="series">Project '+serial+' · '+esc(group)+'</div><h2>'+esc(p.title)+'</h2><div class="meta">'+(p.id==='multi-area-ospf'?'':'')+'<span>Category · '+esc(meta)+'</span><span>'+ids+(academic?' workflow stages':' topology nodes')+'</span><span class="'+(planned?'planned':'complete')+'">'+(planned?'Planned design':'Completed')+'</span></div>'+pills(p.technologies||d.tools)
 html+=section('Project Objective',prose(d.objective))
 html+=section('Problem Statement','<div class="compare"><div><strong>The Problem</strong><p>'+esc(d.problem)+'</p></div><span>→</span><div><strong>'+(planned?'Proposed Solution':'The Solution')+'</strong><p>'+esc(d.solution)+'</p></div></div>')
 html+=section(academic?'Model Workflow':'Network Topology','<div id="atlas"></div><p class="caption">Illustrative '+(academic?'model pipeline':'topology')+' · '+(planned?'Proposed design. Testing is pending.':'Animated paths explain the design. They are not live captures.')+'</p>')
 html+=section('Technical Architecture',prose(d.architecture))+section(academic?'Tools & Methods':'Technologies & Protocols',pills(tags))
 let tasks=d.tasks||P.academicDetails[p.id]?.sections.find(s=>s.type==='steps')?.items||[]
 if(traffic)tasks=tasks.slice(0,3)
 const tiles=a=>'<div class="workgrid">'+a.map((t,i)=>'<div><span>'+(i+1)+'</span><div><strong>'+esc(t.title)+'</strong><p>'+esc(t.text)+'</p></div></div>').join('')+'</div>'
 if(tasks.length)html+=section(planned?'Planned Configuration':academic?'Model Development':'Configuration Tasks',tiles(tasks))
 html+=section(planned?'Verification Plan':'Verification & Testing',checks(d.verification))
 html+=section(planned?'Expected Outcomes':'Key Outcomes',checks(d.outcomes))
 if(d.concept?.steps)html+=section(d.concept.title,prose(d.concept.intro)+tiles(d.concept.steps))
 const commands=tasks.filter(t=>t.cmd)
 if(commands.length&&!traffic)html+=section(planned?'Proposed Commands':'Configuration Commands','<div class="workgrid snippets">'+commands.map(t=>'<div><strong>'+esc(t.title)+'</strong><pre tabindex="0">'+esc(t.cmd)+'</pre></div>').join('')+'</div>')
 if(projects.some(v=>v.id===p.id))html+=section('Reading the CLI Output','<div id="console"></div>')
 const gallery=P.securityGalleries[p.id]||[]
 if(gallery.length)html+=section('Illustrative Lab Views','<div class="examples">'+gallery.map(g=>'<figure><img loading="lazy" src="assets/'+esc(g.src)+'" alt="'+esc(g.caption)+'"><figcaption>'+esc(g.caption)+'</figcaption></figure>').join('')+'</div>')
 if(!gallery.length&&d.screenshots?.length)html+=section(planned?'Planned Screenshots':'Project Screenshots','<p class="caption">Capture checklist · Original screenshots have not been attached.</p><div class="shots">'+d.screenshots.map(s=>'<div><span>▧</span>'+esc(s.label)+'<code>'+esc(s.file)+'</code></div>').join('')+'</div>')
 if(d.learnings?.length)html+=section(planned?'Learning Goals':'Key Learnings','<div class="lessons">'+d.learnings.map(t=>'<div><strong>'+esc(t.title)+'</strong><p>'+esc(t.text)+'</p></div>').join('')+'</div>')
 return html+'</div>'
}
function caseFrame(state,idx){
 const {item,items}=state,foot=$('#modalFoot'),head=$('#modalKicker')
 const sibling=n=>items[(idx+n+items.length)%items.length]
 head.innerHTML='<div class="shead"><div><small>'+esc(item.kindLabel||'Project')+'</small><strong>'+esc(item.title)+'</strong></div><button type="button" class="return">← Back to Portfolio</button></div>'
 const jump=(k,n)=>'<button type="button" id="'+(n<0?'mPrev':'mNext')+'" title="'+esc(sibling(n).title)+'"><small>'+k+' Project</small><strong>'+esc(sibling(n).title)+'</strong></button>'
 foot.innerHTML='<button type="button" class="return">← Back to Projects</button>'+jump('Prev',-1)+'<span>'+(idx+1)+' / '+items.length+'</span>'+jump('Next',1)
 document.querySelectorAll('#modal .return').forEach(b=>b.onclick=closeModal)
 animateCase(item)
}

function labModalHTML(){return '<div id="tabs"></div><div id="labDetail"></div>'}
  function openModal(state) {
    if (!modalState) lastFocus=document.activeElement;endGuide();modalState = state;
    const { type, item={} } = state;$('#modal').classList.toggle('fullcase',type==='project');
    $('#modalKicker').textContent = type === 'lab' ? 'Hands-on Lab'
      : type === 'project' ? (item.kindLabel || 'Project') : (state.kicker || 'Details');
    $('#modalBody').innerHTML = type === 'plain' ? state.html
      : type === 'lab' ? labModalHTML(item)
      : projectModalHTML(item, state.items);
    const project=projects.find(v=>v.id===item?.id)
    if(type==='lab')showLab(item,idx=>openModal({type:'project',item:P.networkingProjects[idx],items:ordered}))
    if(type==='project'&&project)terminal(project)
    $('#modalBody').scrollTop = 0;
    $('#modalBody').querySelector('[data-modal-back]')?.addEventListener('click', () => {
      closeModal();
      document.getElementById(type === 'lab' ? 'labs' : 'projects')?.scrollIntoView({ behavior: 'smooth' });
    });
    const items = state.items || [];
    const idx = items.findIndex((x) => x.id === item?.id);
    const unit = type==='lab'?'Lab':'Project';
    $('#modalFoot').innerHTML = `
      <button type="button" id="mPrev" >← Prev ${unit}</button>
      <span style="font-size:11px;color:var(--faint)">${idx >= 0 ? `${idx + 1} / ${items.length}` : ''}</span>
      <button type="button" id="mNext" >Next ${unit} →</button>`;
    if(type==='project')caseFrame(state,idx);
    $('#mPrev')?.addEventListener('click', () => modalStep(-1));
    $('#mNext')?.addEventListener('click', () => modalStep(1));
    $('#modalFoot').hidden=!items.length;
    $('#modalBackdrop').hidden = false;
    document.body.classList.add('modal-open');document.querySelectorAll('main,header.mast,footer.end').forEach(el=>el.inert=true);
    $('#modalClose').focus();
  }
  function modalStep(delta) {
    if (!modalState?.items?.length) return;
    const items = modalState.items;
    const idx = items.findIndex((x) => x.id === modalState.item.id);
    const next = items[(idx + delta + items.length)%items.length];
    if (next) openModal({ ...modalState, item: next });
  }
  function closeModal() {
    endGuide();
    $('#modalBackdrop').hidden = true;
    document.body.classList.remove('modal-open');document.querySelectorAll('main,header.mast,footer.end').forEach(el=>el.inert=false);lastFocus?.focus({preventScroll:true});
    modalState = null;
  }
  function bindModal() {
    $('#modalClose').addEventListener('click', closeModal);
    $('#modalBackdrop').addEventListener('click', (e) => { if (e.target === $('#modalBackdrop')) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if ($('#modalBackdrop').hidden) return;
      if (e.key === 'Escape') closeModal();
      if(e.target.closest('#viewport,pre'))return; if (e.key === 'ArrowLeft') modalStep(-1);
      if (e.key === 'ArrowRight') modalStep(1);
    });
  }

  
const profile=P.profile,network=P.networkingProjects.filter(p=>p.status==='completed')
const pick=[4,1,5,0,7,8],ordered=[...pick,2,3,6,9].map(i=>network[i])
const notes=[
['DHCP address management','Traced the four-message lease exchange and checked that dynamic leases stayed clear of static devices.','DHCP · DORA'],
['Enterprise switching','Separated user and server VLANs, bundled uplinks with LACP and checked trunk membership.','VLAN · STP · LACP'],
['Three-floor campus network','Connected each floor to two distribution routers and tested an alternate uplink.','Campus · OSPF'],
['Internet access with NAT','Matched private hosts to translated addresses and checked return traffic.','NAT · PAT'],
['Multi-area OSPF','Connected two user networks across Area 0 and verified inter-area routes in the routing table.','OSPF · LSDB'],
['Gateway failover','Tested how a standby router takes over when the primary gateway loses its uplink.','HSRP · VRRP'],
['IPv4 and IPv6 dual stack','Checked both address families independently across the same routed links.','IPv4 · IPv6'],
['BGP peering','Exchanged prefixes between two autonomous systems and checked the selected next hop.','eBGP · AS path'],
['MPLS Layer 3 VPN','Traced customer traffic across a shared provider core using VRFs and label switching.','MPLS · VRF'],
['Banking WAN and LAN','Linked the branch and head office across a simulated WAN and checked both directions.','WAN · VLAN']
]
const paths={external:'M5 19L19 5M6 5h13v13',down:'M12 3v17m-7-7 7 7 7-7',mail:'M2 5h20v14H2z M2 6l10 7L22 6',arrow:'M3 12h17m-7-7 7 7-7 7'}
const icon=k=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
document.querySelectorAll('.resume').forEach(a=>a.href=profile.resume.file)
$('#compose').href='mailto:'+profile.email
$('#linkedin').href=profile.linkedin
$('#copyMail').onclick=async e=>{
 let b=e.currentTarget
 try{await navigator.clipboard.writeText(profile.email);b.textContent='Copied ✓'}catch{let t=document.createElement('textarea');t.value=profile.email;document.body.append(t);t.select();b.textContent=document.execCommand('copy')?'Copied ✓':'Select email to copy';t.remove()}
 setTimeout(()=>b.textContent='Copy email',2400)
}
const art=$('#fabric'),trigger=$('#switchRoute')
trigger.onclick=()=>{
 const backup=art.classList.toggle('failover')
 trigger.textContent=backup?'Restore link':'Test failover'
 trigger.setAttribute('aria-pressed',backup)
 $('#state').textContent=backup?'Backup route active':'Primary route active'
}
function motion(paused){
 art.classList.toggle('still',paused)
 $('#pauseSim').textContent=paused?'▶':'Ⅱ'
 $('#pauseSim').setAttribute('aria-label',paused?'Play animation':'Pause animation')
}
motion(matchMedia('(prefers-reduced-motion: reduce)').matches)
$('#pauseSim').onclick=()=>motion(!art.classList.contains('still'))
const menu=$('#hamburger'),navigation=$('#navigation')
menu.onclick=()=>menu.setAttribute('aria-expanded',navigation.classList.toggle('shown'))
navigation.onclick=()=>{navigation.classList.remove('shown');menu.setAttribute('aria-expanded',false)}
function miniature(i){
 const [layout,...stages]=atlas[network[i].id]
 const cols=layout.split('|').map(c=>c.split(','))
 const nodes=cols.flatMap((col,x)=>col.map((label,y)=>({name:label.split('~')[0],x:29+x*302/(cols.length-1),y:80+(y-(col.length-1)/2)*Math.min(66,116/Math.max(1,col.length-1))})))
 const paths=new Set()
 for(const s of stages)for(const route of s.split(':')[1].split(',')){
  const r=route.trim()
  for(let n=1;n<r.length;n++)paths.add([r[n-1],r[n]].sort().join(''))
 }
 const wires=[...paths].map(k=>{
 const [a,b]=[...k].map(c=>nodes[c.charCodeAt(0)-65])
 return '<path d="M'+a.x+' '+a.y+'L'+b.x+' '+b.y+'" stroke="currentColor" opacity=".65" stroke-width="1.8"/>'
 }).join('')
 const equipment=nodes.map(({name,x,y})=>{
 const glyph=/^(PC|Web|Server|Printer|IP phone)/.test(name)?'M-7 -5H7V4H-7ZM0 4V7M-4 7H4':/^SW/.test(name)?'M-8 -4H8V4H-8ZM-4 -2V2M0 -2V2M4 -2V2':'M-9 0H9M0 -8V8M-6 -3L-9 0 -6 3M6 -3L9 0 6 3'
 return '<g transform="translate('+x+' '+y+')"><circle r="18" fill="currentColor" opacity=".13"/><circle r="13" fill="#102942" stroke="currentColor" stroke-width="1.5"/><path stroke="#e5fcff" stroke-width="1.4" d="'+glyph+'" fill="none"/></g>'
 }).join('')
 return '<svg class="mini" viewBox="0 0 360 160" aria-hidden="true">'+wires+equipment+'</svg>'
}

function card(i){
 const [title,desc,topic]=notes[i]
 return '<button class="caseCard" data-project="'+network[i].id+'"><span class="illustration">'+miniature(i)+'</span><span class="cardBody"><small>'+esc(topic)+'</small><strong>'+esc(title)+'</strong><span>'+esc(desc)+'</span><b>View project '+icon('arrow')+'</b></span></button>'
}
$('#featured').innerHTML=pick.map(card).join('')
$('#remaining').innerHTML=[2,3,6,9].map(card).join('')
const labTitles=['Static and default routes','OSPF neighbour states','EIGRP route selection','VLANs and trunking','EtherChannel and STP','DHCP lease lifecycle','DNS resolution','Troubleshooting a lost connection','ARP and ICMP in Wireshark','Lab device inventory','Windows event analysis','Security log review']
function labRow(i){
 return '<button class="exercise" data-lab="'+P.labs[i].id+'"><small>'+String(labOrder.indexOf(i)+1).padStart(2,'0')+'</small><span>'+labTitles[i]+'</span>'+(P.labs[i].status==='completed'?'':'<em>In progress</em>')+icon('external')+'</button>'
}
const chosen=[7,8,1,3,5],labOrder=[...chosen,0,2,4,6,9,10,11]
$('#labList').innerHTML=chosen.map(labRow).join('')
$('#otherLabs').innerHTML=P.labs.map((_,i)=>chosen.includes(i)?'':labRow(i)).join('')
$('#courseList').innerHTML=[3,0,1,2,5].map(i=>{
 const c=window.CERTIFICATES[i]
 return '<div><img width="54" height="34" loading="lazy" src="'+esc(c.logo)+'" alt=""><span>'+esc(c.title)+'</span><small>'+esc(c.issuer)+'</small>'+(c.verifyUrl?'<a href="'+esc(c.verifyUrl)+'" target="_blank" rel="noopener">View badge ↗</a>':'')+'</div>'
}).join('')
$('#main').addEventListener('click',e=>{
 const t=e.target.closest('[data-project],[data-lab]')
 if(!t)return
 const isLab=!!t.dataset.lab,items=isLab?labOrder.map(i=>P.labs[i]):ordered
 const item=items.find(x=>x.id===(t.dataset.lab||t.dataset.project))
 if(item)openModal({type:isLab?'lab':'project',items,item})
})
const domains=[
 ['Routing','M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4','IPv4 / IPv6|OSPF|BGP|Static routing'],
 ['Switching','M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5','VLANs|STP / RSTP|EtherChannel|802.1Q'],
 ['Network services','M3 3h18v7H3zM3 14h18v7H3zM6 6h2M6 17h2','DHCP|DNS|NAT / PAT|HSRP / VRRP'],
 ['Diagnostics','M3 3h18v18H3zM6 8l4 4-4 4m7 0h5','Wireshark|Cisco IOS|GNS3|Packet Tracer']
]
$('.domains').innerHTML=domains.map(([title,path,terms])=>'<div><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><path d="'+path+'"/></svg><h3>'+title+'</h3><div>'+terms.split('|').map(t=>'<span>'+t+'</span>').join('')+'</div></div>').join('')
const anchors=[...navigation.children]
function updateCurrent(){
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-4?anchors.at(-1):anchors.filter(a=>$(a.hash).getBoundingClientRect().top<=118).pop()||anchors[0]
 for(const a of anchors)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
}
updateCurrent()
addEventListener('scroll',updateCurrent,{passive:true})
addEventListener('resize',updateCurrent)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('shown')){navigation.onclick();menu.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('.mast'))navigation.onclick()})

bindModal()


})();
