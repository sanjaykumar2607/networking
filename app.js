const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const paths={arrow:'M4 12h16m-7-7 7 7-7 7',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',mail:'M2 5h20v14H2z M2 6l10 7L22 6',pin:'M12 22Q4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',copy:'M8 8h13v13H8z M4 16H3V3h13v1'}
all('i[data-i]').forEach(i=>i.innerHTML='<svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="'+paths[i.dataset.i]+'"/></svg>')
all('.resume').forEach(a=>a.href=resumeURL.replace(/file\/d\/([^/]+)\/.*/, 'uc?export=download&id=$1'))
const address=$('#address').textContent
$('#email').href='mailto:'+address
$('#copy').onclick=async()=>{
 let ok=false
 try{await navigator.clipboard.writeText(address);ok=true}catch{
 let range=document.createRange();range.selectNodeContents($('#address'));getSelection().removeAllRanges();getSelection().addRange(range);ok=document.execCommand('copy')}
 $('#copy span').textContent=ok?'Email copied':'Select and copy the address below'
 setTimeout(()=>$('#copy span').textContent='Copy',2400)
}
const menu=$('#menu'),nav=$('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}
document.body.appendChild(document.querySelector('#motion'))
const video=$('video'),motion=$('#motion')
function state(){motion.textContent=video.paused?'▶':'Ⅱ';motion.setAttribute('aria-label',video.paused?'Play animation':'Pause animation')}
video.onplay=video.onpause=state
motion.onclick=()=>video.paused?video.play().catch(state):video.pause()
state()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)motion.click()
const summaries=[
'Keep static devices out of the lease pool and trace the four messages behind a new address.',
'Carry two VLANs across a pair of links bundled with LACP.',
'Connect three floors to two distribution routers and test an uplink failure.',
'Let clients share a public IP while keeping a web server on a fixed translation.',
'Trace a route between two user networks through the Area 0 backbone.',
'Test what happens to the default gateway when the active router goes offline.',
'Run IPv4 and IPv6 across the same links and check each path independently.',
'Exchange prefixes between AS 65001 and AS 65002 over a transit link.',
'Keep customer routes separate across a shared provider backbone.',
'Connect the branch and head office while separating user and service traffic.'
]
const tags=a=>'<div class="tags">'+a.map(t=>'<span>'+t+'</span>').join('')+'</div>'
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const diagram=x=>'<img src="media/'+x.id+'.svg" alt="Illustrative topology for '+x.short+'">'
const details=(x,i)=>'<button data-index="'+i+'" aria-label="View details for '+(x.short||x.title)+'">View details →</button>'
let visible=projects
const dialog=$('dialog'),body=$('article')
let list,pos,lab
const block=(h,s)=>'<h3>'+h+'</h3><p>'+escapeText(s)+'</p>'
const bullets=a=>'<ul>'+a.map(x=>'<li>'+escapeText(x)+'</li>').join('')+'</ul>'
const code=s=>'<pre>'+escapeText(s)+'</pre>'
let timer,stopFlow
dialog.onclose=()=>{if(!dialog.open){stopFlow?.();clearInterval(timer)}}
function show(i){
 stopFlow?.();stopFlow=null;dialog.classList.remove("caseview")
 clearInterval(timer)
 pos=(i+list.length)%list.length
 const x=list[pos],p=lab?projects[x.index]:x,kind=lab?'lab':'project'
 $('#counter').textContent=kind+' / '+(pos+1)+' of '+list.length
 $('#prev').textContent='← Previous '+kind
 $('#next').textContent='Next '+kind+' →'
 if(x.extra){$('#tabs').hidden=true;body.innerHTML='<h2 id="heading">'+escapeText(x.title)+'</h2>'+tags(x.technologies)+block(x.status==='planned'?'Planned work':'Overview',x.summary)+bullets(x.points);if(!dialog.open)dialog.showModal();body.scrollTop=0;return}
 dialog.classList.toggle('caseview',!lab);body.innerHTML='<h2 id="heading">'+escapeText(x.title)+'</h2><p>'+x.tools.join(' · ')+'</p>'+(lab?'':'<div class="pane">')+(!lab?'<div id="walk"></div>':!p?'':diagram(p)+'<aside>Illustrative topology · '+p.short+' · Moving dashes show links</aside>')+
 (lab?block('Situation',x.situation)+block('Task',x.objective)+'<h3>Action</h3>'+bullets(x.points)+(x.cmd?code(x.cmd):'')+block(x.status==='completed'?'Result':'Progress',x.outcome)+(!p?'':'<button id="related">Explore project → '+p.short+'</button>'):
 block('Outcome',p.outcomes[0])+block('Objective',p.objective)+block('Problem',p.problem)+block('Solution',p.solution)+block('Architecture',p.architecture)+'<p>'+p.protocols.join(' · ')+'</p>'+
 (p.steps?'<h3>Protocol sequence</h3>'+bullets(p.steps.map(s=>s.title+' — '+s.text)):'')+
 '</div><div class="pane"><h3>Configuration</h3>'+p.tasks.map((t,j)=>'<details '+(j===0?'open':'')+'><summary>0'+(j+1)+' · '+escapeText(t.title)+'</summary><p>'+escapeText(t.text)+'</p>'+(t.cmd?code(t.cmd):'')+'</details>').join('')+
 '</div><div class="pane"><div id="console"></div><h3>Verification</h3>'+bullets(p.verification)+'<h3>Outcomes</h3>'+bullets(p.outcomes)+'<h3>Lessons learned</h3>'+bullets(p.learnings.map(t=>t.title+' — '+t.text))+'</div>')
 if(lab&&p)$('#related').onclick=()=>{lab=false;list=projects;show(x.index)}
 if(p?.id==='dhcp-ipam'&&lab&&x.id==='dhcp-implementation'){
  body.querySelector('aside').insertAdjacentHTML('afterend','<div id="dora"><div class="bar">Client <div class="track"></div> DHCP server</div><p></p><button id="play">Play DORA</button> · <button id="step">Next step →</button></div>')
  let n=0
  const draw=()=>{
   const s=p.steps[n]
   $('#dora p').textContent=(n+1)+'/4 · '+s.title+' — '+s.text
   $('.track').className='track '+(n%2?'back':'forward')
  }
  const advance=()=>{n=(n+1)%4;draw()}
  const stop=()=>{clearInterval(timer);timer=null;$('#play').textContent='Play DORA'}
  stop();draw()
  $('#step').onclick=()=>{stop();advance()}
  $('#play').onclick=()=>{if(timer){stop();return}$('#play').textContent='Pause';timer=setInterval(advance,3500)}
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#play').click()
 }
 const tabs=$('#tabs')
 tabs.replaceChildren()
 tabs.hidden=lab
 if(!lab){
  terminal(p);const panels=body.querySelectorAll('.pane')
  ;['Topology','Configuration','CLI & checks'].forEach((title,index)=>{
   const tab=document.createElement('button')
   tab.textContent=title
   tab.onclick=()=>{
    stopFlow?.();if(index===0)stopFlow=walkthrough(p);panels.forEach((panel,j)=>panel.hidden=index!==j)
    Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-pressed',index===j))
    body.scrollTop=0
   }
   tabs.append(tab)
  })
  tabs.firstChild.click()
 }
 if(!dialog.open)dialog.showModal()
 body.scrollTop=0
}
for(let sel of ['#cards','#rows'])$(sel).onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 lab=sel==='#rows';list=lab?filteredLabs:visible;show(+b.dataset.index)
}
$('#prev').onclick=()=>show(pos-1)
$('#next').onclick=()=>show(pos+1)
$('#close').onclick=()=>dialog.close()
dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(pos+1);if(e.key==='ArrowLeft')show(pos-1)}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}

const links=[...nav.children]
function activeLink(){
 let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=140).pop()||links[0]
 if(window.innerHeight+scrollY>=document.documentElement.scrollHeight-4)current=links.at(-1)
 links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',activeLink,{passive:true})
activeLink()

const icons=['M3 12h18m-4-4 4 4-4 4M7 4 3 8l4 4M3 8h11','M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5','M3 3h18v7H3zM3 14h18v7H3zM6 6h2M6 17h2','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6','M12 2l9 4v6q0 6-9 10Q3 18 3 12V6zM8 12l3 3 5-6']
const glyph=i=>'<i class="glyph"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg></i>'
const categories=['Routing','Switching','Network Services','Troubleshooting & Packet Analysis','Security Monitoring']
const order=['static','multi','eigrp','vlan','stp','dhcp','dns','connectivity','wireshark','nmap','sysmon','splunk']
labs.sort((a,b)=>order.indexOf(a.id.split('-')[0])-order.indexOf(b.id.split('-')[0]))
labs[8].title='Wireshark analysis of ARP and ICMP'
let filteredLabs=labs
function drawLabs(){ $('#rows').innerHTML=filteredLabs.map((x,i)=>{
 const k=[0,0,0,1,1,2,2,3,3,3,4,4][labs.indexOf(x)]
 return '<div class="tile lab"><div class="cap">'+glyph(k)+'<small>'+categories[k]+'</small></div><h3>'+x.title+'</h3>'+tags(x.tools)+'<aside>'+x.points.length+' activities · '+(x.status==='completed'?'Completed':'Practising')+'</aside>'+details(x,i).replace('View details →','View Lab Details ↗')+'</div>'
}).join('')
}
drawLabs()
function credential(n){const key={'AWS Academy Cloud Architecting':'BG5zTeap','AWS Academy Cloud Foundations':'8dLGSgaC'}[n];return key?'<a href="https://www.credly.com/go/'+key+'" target="_blank" rel="noopener">View Credential ↗</a>':''}
const courses=[
 ['AWS Academy Cloud Architecting','AWS Academy','aws','Cloud & AWS'],
 ['AWS Academy Cloud Foundations','AWS Academy','aws','Cloud & AWS'],
 ['AWS Networking','Simplilearn SkillUp','aws','Cloud & AWS'],
 ['CCNA training','Simplilearn SkillUp','simplilearn','Networking'],
 ['Introduction to Computer Networking','Simplilearn SkillUp','simplilearn','Networking'],
 ['Introduction to Cybersecurity','Cisco Networking Academy','cisco','Security'],
 ['Certified Online Fraud Prevention Specialist (COFPS)','Hack & Fix','hackfix','Security'],
 ['Ethical Hacking: Beginner to Advanced','IHACK Academy','ihack','Security'],
 ['Threat Intelligence Analyst','arcX','arcx','Security'],['Computer Forensics and Digital Forensics Masterclass PRO+','Udemy · OCSALY Academy','udemy','Security'],['Multipass & VM Security','Udemy · Digital Dojo','udemy','Security'],['SOC Analyst Strong Foundations','Udemy · Subhalk Mishra','udemy','Security'],['Android Bug Bounty Hunting: Hunt Like a Rat','EC-Council','ec-council','Security'],['Linux 101: Fundamentals','TCM Security','tcm','Systems & Dev'],['Java Mastering the Fundamentals','Scaler','scaler','Systems & Dev']
]
for(const group of ['All','Cloud & AWS','Networking','Security','Systems & Dev']){
 const button=document.createElement('button'),items=courses.filter(x=>group==='All'||group===x[3])
 button.textContent=group+' ('+items.length+')'
 button.onclick=()=>{
 all('#categories button').forEach(t=>t.setAttribute('aria-pressed',button===t))
 $('#courses').innerHTML=items.map(([name,issuer,logo,category])=>'<div class="tile" data-group="'+category+'"><div class="cap"><img src="media/'+logo+'.png" alt="">'+glyph(category==='Security'?4:category==='Networking'?1:2)+'</div><label>'+category+'</label><h3>'+name+'</h3><p>'+issuer+'</p>'+credential(name)+'</div>').join('')
 }
 $('#categories').append(button)
}
$('#categories button').click()
all('#experience .tile').forEach((t,i)=>{t.insertAdjacentHTML('afterbegin','<small>'+(i?'Volunteer':'Training')+'</small>')})


icons.push('M12 8v5M3 17v-4h18v4M9 2h6v6H9zM1 17h5v5H1zM10 17h5v5h-5zM18 17h5v5h-5z','M4 6l6 6-6 6m9 0h8','M3 3h18v13H3zM12 16v5m-5 0h10','M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5M22 9v8',paths.pin)
const role=$('.intro strong')
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const roles=['Network Engineer','Routing & Switching','Cyber Security Analyst','NOC Engineer']
 let index=0
 function type(){if(video.paused){setTimeout(type,1000);return}
 index=(index+1)%roles.length
 let n=0
 const run=setInterval(()=>{role.textContent=roles[index].slice(0,++n);if(n===roles[index].length){clearInterval(run);setTimeout(type,3000)}},75)}
 setTimeout(type,4000)
}
$('#facts').innerHTML=[[8,'Education','B.Tech Computer Science & Engineering','Amrita Vishwa Vidyapeetham, Chennai<br>Graduated December 2024'],[5,'Professional focus','Routing & Switching','NOC Operations<br>Network Troubleshooting<br>IT Infrastructure Support'],[6,'Learning through','GNS3 labs','Cisco Packet Tracer<br>Wireshark packet analysis'],[9,'Based in','Hyderabad, Telangana, India','']].map(([i,k,t,s])=>'<div class="tile">'+glyph(i)+'<div><label>'+k+'</label><h3>'+t+'</h3>'+s+'</div></div>').join('')
$('#timeline').innerHTML=[[8,'2020 – Dec 2024','B.Tech, Computer Science & Engineering','Amrita Vishwa Vidyapeetham, Chennai','Studied computer science, networking fundamentals and information security.'],[5,'October 2025','Hands-on Networking Training','Tungabhadra Networks · 45 days','Configured simulated networks and practised routing and switching in GNS3.'],[4,'Jan 2026 – Feb 2026','Cybercrime Research & Awareness Volunteer','WingCode Partner / CyberHelps','Supported cybercrime awareness, public-source research and reporting guidance.']].map(([i,date,title,place,description])=>'<div class="event">'+glyph(i)+'<div class="tile"><label>'+date+'</label><h3>'+title+'</h3><span>'+place+'</span><p>'+description+'</p>'+(i===8?'':'<a href="#experience">View details ↗</a>')+'</div></div>').join('')
$('#tools').innerHTML=[[5,'Networking Fundamentals','OSI Model|TCP/IP|IPv4 Addressing|Subnetting|LAN/WAN'],[0,'Routing','Static Routing|Default Routing|OSPF|Multi-Area OSPF|Basic EIGRP and BGP concepts'],[1,'Switching','VLANs|Trunking|Inter-VLAN Routing|STP/RSTP|EtherChannel|LACP/PAgP concepts'],[2,'Core Network Services','DNS|DHCP|NAT|ARP|ICMP'],[6,'Tools','GNS3|Cisco Packet Tracer|Wireshark|Nmap|Splunk|Sysmon'],[7,'Operating Systems','Windows|Linux|RHEL fundamentals']].map(([i,t,skills])=>'<div class="tile">'+glyph(i)+'<h3>'+t+'</h3><div class="tags">'+skills.split('|').map((s,j)=>'<span>'+glyph((i+j)%8)+s+'</span>').join('')+'</div></div>').join('')
const labels=['Network Services','Switching','Campus Design','NAT / PAT','Dynamic Routing','High Availability','IPv6','BGP','MPLS','WAN / LAN']
const blurbs=['Configured DHCP scopes and exclusions, then verified the lease lifecycle in a Wireshark capture.','Built a VLAN-based LAN and tested trunking, inter-VLAN routing and redundant links.','Designed a campus network with three access switches and redundant distribution routers.','Configured address translation for internet access and checked the resulting NAT table.','Connected two OSPF areas through Area 0 and checked neighbour states and inter-area routes.','Tested gateway failover when an active router went offline.','Verified IPv4 and IPv6 reachability across the same network.','Exchanged routes between two autonomous systems using eBGP.','Separated customer routes using VRFs over a shared provider network.','Connected the branch office and headquarters over a simulated WAN.']
function card(x,i){
 let n=projects.indexOf(x),j=additional.indexOf(x),level=n<2?1:n<5?2:n<8?3:4
 let category=labels[n]||['Wireshark','Sysmon','NLP','TensorFlow'][j-9]||'Roadmap'
 return '<div class="tile project"><div class="cap">'+glyph([2,1,5,0,0,1,5,0,1,5][n]??(j===12?3:7))+'<small>'+category+'</small></div><h3>'+escapeText(x.title)+'</h3><p>'+escapeText(blurbs[n]||x.summary)+'</p>'+tags((x.protocols||x.technologies).slice(0,4))+'<aside><b></b>'+(x.status==='planned'?'Planned':n<0?'Completed · '+(j<11?'Security Lab Project':'Academic Project'):'Completed · Level '+level+' '+['','Networking Foundations','Enterprise Network Implementation','Advanced Network Engineering','Service Provider Networks'][level])+'</aside>'+details(x,i).replace('View details →','View Details ↗')+'</div>'
}
let expanded=false
function renderProjects(){
 visible=expanded?projects.concat(additional.slice(0,9)):projects.slice(0,8)
 $('#cards').innerHTML=visible.map(card).join('')
 $('#expand').textContent=expanded?'Show Featured Projects ↑':'View All Projects (19) ↓'
 $('#expand').setAttribute('aria-expanded',expanded)
}
$('#expand').onclick=()=>{expanded=!expanded;renderProjects();if(!expanded)$('#projects').scrollIntoView()}
renderProjects()
for(const [i,t] of ['Cybersecurity Lab Projects','Academic Projects'].entries()){
 const entries=additional.slice(9+i*2,11+i*2),group=document.createElement('div')
 group.innerHTML='<div class="cap"><h3>'+t+'</h3><small>'+(i?'Research':'Security')+'</small></div><div class="grid">'+entries.map(card).join('')+'</div>'
 group.onclick=e=>{const b=e.target.closest('button');if(b){list=entries;lab=false;show(+b.dataset.index)}}
 $('#extra').append(group)
}
for(const [i,t] of ['All 12',...categories].entries()){
 const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',i===0)
 b.onclick=()=>{filteredLabs=labs.filter((x,j)=>!i||[1,1,1,2,2,3,3,4,4,4,5,5][j]===i);drawLabs();all('#labFilters button').forEach(a=>a.setAttribute('aria-pressed',a===b))}
 $('#labFilters').append(b)
}
$('#totals').innerHTML=['15 Total Credentials','3 Cloud & AWS','2 Networking','8 Security','2 Systems & Development'].map((s,i)=>'<span>'+glyph([4,2,5,4,6][i])+s+'</span>').join('')
all('#experience .tile').forEach((el,i)=>{
 const h=el.querySelector('h3')
 h.textContent=i?'Cybercrime Research & Awareness Volunteer — WingCode Partner / CyberHelps':'Hands-on Networking Training — Tungabhadra Networks'
 el.querySelector('label').before(h)
 el.querySelector('label').textContent=i?'Unpaid Volunteer Experience · January – February 2026':'Training Program · 45 days · October 2025'
 el.querySelector('p').remove()
 el.innerHTML+=bullets(i?['Helped people understand reporting procedures for cybercrime concerns.','Contributed to awareness presentations and educational materials.','Reviewed public information related to suspected impersonation profiles.','Helped users document suspicious accounts and report them through platform channels.','Prepared summaries and organised supporting documentation.']:['Practised networking fundamentals.','Worked on GNS3 routing and switching exercises.','Configured simulated networking environments.'])+'<em>'+(i?'Unpaid community volunteer work.':'Training program, separate from employment.')+'</em>'
})
