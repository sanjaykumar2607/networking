const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const paths={arrow:'M4 12h16m-7-7 7 7-7 7',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',mail:'M2 5h20v14H2z M2 6l10 7L22 6',pin:'M12 22Q4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',copy:'M8 8h13v13H8z M4 16H3V3h13v1'}
all('i[data-i]').forEach(i=>i.innerHTML='<svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="'+paths[i.dataset.i]+'"/></svg>')
all('.resume').forEach(a=>a.href=resumeURL)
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
$('#tools').innerHTML=[['Routing','IPv4 & IPv6 · OSPF · BGP · MPLS L3VPN · Static and default routes'],['Switching & services','VLANs · 802.1Q · STP · EtherChannel · HSRP · VRRP · DHCP · NAT/PAT'],['Simulation & diagnostics','GNS3 · Cisco IOS · Packet Tracer · Wireshark · Ping · Traceroute']].map(([h,p],i)=>'<div class="tile"><label>0'+(i+1)+'</label><h3>'+h+'</h3><p>'+p+'</p></div>').join('')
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
function filter(f){
visible=projects.filter(x=>f==='All'||x.category===f)
all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))
$('#cards').innerHTML=visible.map((x,i)=>'<div class="tile">'+'<label>'+x.category+' / '+String(projects.indexOf(x)+1).padStart(2,'0')+'</label><h3>'+x.short+'</h3><p>'+summaries[projects.indexOf(x)]+'</p>'+tags(x.protocols.slice(0,3))+diagram(x)+details(x,i)+'</div>').join('')
}
for(const f of ['All','Routing','Switching','Services']){
 let b=document.createElement('button');b.dataset.f=f;b.textContent=f==='All'?'All (10)':f;b.onclick=()=>filter(f);$('#filters').append(b)
}
filter('All')
const dialog=$('dialog'),body=$('article')
let list,pos,lab
const block=(h,s)=>'<h3>'+h+'</h3><p>'+escapeText(s)+'</p>'
const bullets=a=>'<ul>'+a.map(x=>'<li>'+escapeText(x)+'</li>').join('')+'</ul>'
const code=s=>'<pre>'+escapeText(s)+'</pre>'
let timer
dialog.onclose=()=>clearInterval(timer)
function show(i){
 clearInterval(timer)
 pos=(i+list.length)%list.length
 const x=list[pos],p=lab?projects[x.index]:x,kind=lab?'lab':'project'
 $('#counter').textContent=kind+' / '+(pos+1)+' of '+list.length
 $('#prev').textContent='← Previous '+kind
 $('#next').textContent='Next '+kind+' →'
 body.innerHTML='<h2 id="heading">'+escapeText(x.title)+'</h2><p>'+x.tools.join(' · ')+'</p>'+(lab?'':'<div class="pane">')+(!p?'':diagram(p)+'<aside>Illustrative topology · '+p.short+' · Moving dashes show links</aside>')+
 (lab?block('Situation',x.situation)+block('Task',x.objective)+'<h3>Action</h3>'+bullets(x.points)+(x.cmd?code(x.cmd):'')+block(x.status==='completed'?'Result':'Progress',x.outcome)+(!p?'':'<button id="related">Explore project → '+p.short+'</button>'):
 block('Outcome',p.outcomes[0])+block('Objective',p.objective)+block('Problem',p.problem)+block('Solution',p.solution)+block('Architecture',p.architecture)+'<p>'+p.protocols.join(' · ')+'</p>'+
 (p.steps?'<h3>Protocol sequence</h3>'+bullets(p.steps.map(s=>s.title+' — '+s.text)):'')+
 '</div><div class="pane"><h3>Configuration</h3>'+p.tasks.map((t,j)=>'<h4>'+(j+1)+'. '+escapeText(t.title)+'</h4><p>'+escapeText(t.text)+'</p>'+(t.cmd?code(t.cmd):'')).join('')+
 '</div><div class="pane"><h3>CLI example</h3>'+code(p.cli.lines.join('\n'))+'<h3>Verification</h3>'+bullets(p.verification)+'<h3>Outcomes</h3>'+bullets(p.outcomes)+'<h3>Lessons learned</h3>'+bullets(p.learnings.map(t=>t.title+' — '+t.text))+'</div>')
 if(lab&&p)$('#related').onclick=()=>{lab=false;list=projects;show(x.index)}
 if(p?.id==='dhcp-ipam'&&(!lab||x.id==='dhcp-implementation')){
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
  const panels=body.querySelectorAll('.pane')
  ;['Overview','Configuration','Verification'].forEach((title,index)=>{
   const tab=document.createElement('button')
   tab.textContent=title
   tab.onclick=()=>{
    panels.forEach((panel,j)=>panel.hidden=index!==j)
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
 lab=sel==='#rows';list=lab?labs:visible;show(+b.dataset.index)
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
$('#rows').innerHTML=labs.map((x,i)=>{
 const k=[0,0,0,1,1,2,2,3,3,3,4,4][i]
 return '<div class="tile lab"><div class="cap">'+glyph(k)+'<small>'+categories[k]+'</small></div><h3>'+x.title+'</h3>'+tags(x.tools)+'<aside>'+x.points.length+' activities · '+(x.status==='completed'?'Completed':'Practising')+'</aside>'+details(x,i).replace('View details →','View Lab Details ↗')+'</div>'
}).join('')
const courses=[
 ['AWS Academy Cloud Architecting','AWS Academy','aws','Cloud & AWS'],
 ['AWS Academy Cloud Foundations','AWS Academy','aws','Cloud & AWS'],
 ['AWS Networking','Simplilearn SkillUp','aws','Cloud & AWS'],
 ['CCNA training','Simplilearn SkillUp','simplilearn','Networking'],
 ['Introduction to Computer Networking','Simplilearn SkillUp','simplilearn','Networking'],
 ['Introduction to Cybersecurity','Cisco Networking Academy','cisco','Security'],
 ['Certified Online Fraud Prevention Specialist (COFPS)','Hack & Fix','hackfix','Security'],
 ['Ethical Hacking: Beginner to Advanced','IHACK Academy','ihack','Security'],
 ['Threat Intelligence Analyst','arcX','arcx','Security']
]
for(const group of ['All','Cloud & AWS','Networking','Security']){
 const button=document.createElement('button'),items=courses.filter(x=>group==='All'||group===x[3])
 button.textContent=group+' ('+items.length+')'
 button.onclick=()=>{
 all('#categories button').forEach(t=>t.setAttribute('aria-pressed',button===t))
 $('#courses').innerHTML=items.map(([name,issuer,logo,category])=>'<div class="tile"><div class="cap"><img src="media/'+logo+'.png" alt="">'+glyph(category==='Security'?4:category==='Networking'?1:2)+'</div><label>'+category+'</label><h3>'+name+'</h3><p>'+issuer+'</p></div>').join('')
 }
 $('#categories').append(button)
}
$('#categories button').click()
all('#tools .tile').forEach((t,i)=>{t.querySelector('label').outerHTML=glyph([0,1,3][i]);t.querySelector('p').outerHTML=tags(t.querySelector('p').textContent.split(' · '))})
all('#experience .tile').forEach((t,i)=>{t.insertAdjacentHTML('afterbegin','<small>'+(i?'Volunteer':'Training')+'</small>')})

