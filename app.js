const state = { screen: 'home', role: 'patient', tab: 'home', modal: null, selectedDoctor: 0 };

const icons = {
  home:'⌂', messages:'▱', notifications:'♧', profile:'♙', back:'‹', bell:'♧', health:'♥', doctor:'♙', help:'☁', share:'⌯', allergy:'♨', meds:'✿', history:'▤', results:'⌛', vaccines:'⌁', link:'⌘', clock:'◷', download:'⇩', search:'⌕', shield:'♢', lock:'▣', calendar:'□', device:'▱', person:'♙', menu:'☰', note:'✎', plus:'＋', qr:'▦'
};

const healthItems = [
  ['Allergies','2 registered','allergy'],['Medications','3 active','meds'],['Medical History','12 records','history'],['Test Results','8 studies','results'],['Vaccinations','5 registered','vaccines']
];
const doctors = [
  {name:'Dr. Mariana López', specialty:'Pediatrician', rating:'4.8 (128)', place:'Tekax, Yucatán', available:'Available today', avatar:'👩🏻‍⚕️'},
  {name:'Dr. Carlos Núñez', specialty:'General Medicine', rating:'4.7 (96)', place:'Tekax, Yucatán', available:'Available tomorrow', avatar:'👨🏽‍⚕️'},
  {name:'Dr. Paulina Chan', specialty:'Gynecology', rating:'4.9 (142)', place:'Mérida, Yucatán', available:'Available today', avatar:'👩🏽‍⚕️'}
];

function icon(name, cls=''){ return `<span class="icon ${cls}" aria-hidden="true">${icons[name] || name}</span>`; }
function avatar(content, cls=''){ return `<div class="avatar ${cls}">${content}</div>`; }
function topBar(title, opts={}){
  return `<header class="topbar">
    ${opts.back ? `<button class="icon-btn" data-back aria-label="Back">${icon('back')}</button>` : '<span class="top-spacer"></span>'}
    <h1>${title}</h1>
    ${opts.action ? `<button class="icon-btn" data-action="${opts.action}" aria-label="${opts.label||opts.action}">${icon(opts.action)}</button>` : '<span class="top-spacer"></span>'}
  </header>`;
}
function nav(active=state.tab){
  const items = [['home','Home'],['messages','Messages'],['notifications','Notifications'],['profile','Profile']];
  return `<nav class="bottom-nav">${items.map(([key,label])=>`<button data-nav="${key}" class="${active===key?'active':''}">${icon(key)}<span>${label}</span>${key==='messages'?'<b>2</b>':''}</button>`).join('')}</nav>`;
}
function shell(content, navActive=state.tab, extra=''){ return `<main class="phone ${extra}"><section class="screen">${content}</section>${navActive===false?'':nav(navActive)}</main>`; }
function logo(){ return `<div class="brand"><span class="brand-mark">✣</span><span>RED <em>VITAL</em></span></div>`; }
function row(title, sub, ico='history', action='detail'){
  return `<button class="list-row" data-open="${action}"><span class="row-icon">${icon(ico)}</span><span class="row-copy"><strong>${title}</strong><small>${sub}</small></span>${icon('back','chevron')}</button>`;
}
function home(){
  return shell(`<div class="home-head"><div>${logo()}<h2>Hello, Carmita 👋</h2><p>Your health, in one place.</p></div><button class="icon-btn" data-nav="notifications">${icon('bell')}</button></div>
    <div class="feature-grid">
      <button class="feature blue" data-open="health">${icon('health')}<strong>My Health</strong><small>View your medical information</small></button>
      <button class="feature mint" data-open="doctors">${icon('doctor')}<strong>Find a Doctor</strong><small>Find specialists near you</small></button>
      <button class="feature lavender" data-open="community">${icon('help')}<strong>I Need Help</strong><small>Ask the community</small></button>
      <button class="feature gradient" data-open="share">${icon('share')}<strong>Share Information</strong><small>You decide who can view your data</small></button>
    </div>
    <article class="tip"><div><strong>Tip of the Day</strong><p>A better diagnosis starts<br>with better information.</p></div><span class="tip-shield">♡</span></article>`, 'home');
}
function health(){
  return shell(`${topBar('My Health',{back:true,action:'menu',label:'More'})}
    <button class="share-banner" data-open="share">${icon('share')}<span><strong>Share my information</strong><small>You decide who can view your information.</small></span></button>
    <div class="stack">${healthItems.map(x=>row(x[0],x[1],x[2],`records:${x[0]}`)).join('')}</div>`, 'home');
}
function share(){
  return shell(`${topBar('Share Information',{back:true})}<section class="share-hero"><div class="big-shield">${icon('lock')}</div><h2>You're in control</h2><p>Share your information securely<br>and for the time you choose.</p></section>
    <h3 class="section-label">Sharing options</h3><div class="stack sharing">${row('Generate secure link','Create a link to share','link','secure-link')}${row('Temporary access','Choose how long','clock','temporary')}${row('Download PDF','Download your medical information','download','download')}</div>
    <button class="primary wide" data-open="share-now">Share now</button><p class="privacy">${icon('lock')} Only you can share your information.</p>`, false);
}
function community(){
  const posts=[['Maria G.','6 hours ago','Looking for a pediatrician in Texas. Any recommendations?','Pediatrics','3 responses','👩🏽'],['José M.','6 hours ago','Need a psychologist for anxiety. Anyone you recommend?','Mental Health','5 responses','👨🏽'],['Ana P.','1 day ago','Looking for a nutritionist in Mérida.','Nutrition','2 responses','👩🏻']];
  return shell(`${topBar('I Need Help',{back:true})}<label class="search">${icon('search')}<input placeholder="What do you need?" data-community-search /></label><p class="example">Example: Looking for pediatrician in Texas</p><h3 class="section-label">Recent posts</h3>
    <div class="posts">${posts.map(p=>`<article class="post">${avatar(p[5])}<div><strong>${p[0]}</strong><small>${p[1]}</small><p>${p[2]}</p><footer><span>${p[3]}</span><button data-open="comments">${p[4]}</button></footer></div><button class="dots">•••</button></article>`).join('')}</div><button class="floating" data-open="new-post">${icon('plus')} New Post</button>`, 'home');
}
function doctorsView(){
  return shell(`${topBar('Find a Doctor',{back:true,action:'bell'})}<label class="search">${icon('search')}<input placeholder="Search specialty, name..." data-doctor-search /></label><div class="filters"><button>Specialty⌄</button><button>Location⌄</button><button>Availability</button></div><h3 class="section-label">Recommended Doctors</h3><div class="doctor-list">${doctors.map((d,i)=>doctorCard(d,i)).join('')}</div>`, 'home');
}
function doctorCard(d,i){ return `<article class="doctor-card">${avatar(d.avatar,'doctor-avatar')}<div><strong>${d.name}</strong><small>${d.specialty}</small><span class="rating">★ ${d.rating}</span><small>${d.place}</small><em>${d.available}</em></div><button data-doctor="${i}">View profile</button></article>`; }
function doctorProfile(){ const d=doctors[state.selectedDoctor]; return shell(`<div class="profile-hero">${topBar('',{back:true,action:'menu'})}${avatar(d.avatar,'profile-avatar')}</div><section class="doctor-profile"><button class="heart">♡</button><h2>${d.name}</h2><p>${d.specialty}</p><p class="doctor-meta"><span>★ ${d.rating} reviews</span><span>⌖ ${d.place}</span><em>${d.available} 9:00 AM - 5:00 PM</em></p><hr><h3>About</h3><p>Pediatrician with over 8 years of experience in comprehensive care for children and adolescents.</p><h3>Services</h3><div class="chips"><span>Pediatric Consultation</span><span>Well Child Check</span><span>Vaccines</span><span>Childhood Diseases</span></div></section><div class="dual-actions"><button data-open="conversation">Send Message</button><button class="primary" data-open="appointment">Book Appointment</button></div>`, false, 'no-pad'); }
function messages(){ const chats=[['👩🏻‍⚕️','Dr. Mariana López','Thank you for sharing your information. I reviewed the results.','10:30 AM'],['👨🏽‍⚕️','Dr. Carlos Núñez','Did you complete the studies?','Yesterday'],['👩🏽‍⚕️','Nutritionist Andrea',"I'm sharing the meal plan with you.",'2 days ago'],['✣','Red Vital Support','Your information was shared securely.','3 days ago']]; return shell(`${topBar('Messages',{action:'bell'})}<label class="search">${icon('search')}<input placeholder="Search messages..." /></label><div class="tabs"><button>All</button><button class="active">Doctors</button><button>Community</button><button>System</button></div><div class="chat-list">${chats.map((c,i)=>`<button class="chat" data-open="conversation">${avatar(c[0])}<span><strong>${c[1]}</strong><small>${c[2]}</small></span><time>${c[3]}</time>${i===0?'<b>2</b>':''}</button>`).join('')}</div>`, 'messages'); }
function notifications(){ const notes=[['👩🏻‍⚕️','Dr. Mariana López sent you a new message.','10 minutes ago'],['▣','Your information was shared with Dr. Carlos Núñez.','1 hour ago'],['□','Reminder: you have an appointment tomorrow at 10:00 AM.','3 hours ago'],['⌛','New lab result added to your history.','Yesterday']]; return shell(`${topBar('Notifications')}<div class="notification-list">${notes.map(n=>`<button class="notification" data-open="detail">${avatar(n[0])}<span><strong>${n[1]}</strong><small>${n[2]}</small></span><i>•••</i></button>`).join('')}</div>`, 'notifications'); }
function profile(){ return shell(`${topBar('Profile')}<button class="profile-card" data-open="personal">${avatar('👩🏽‍⚕️')}<span><strong>Carmita Pech</strong><small>View and edit profile</small></span>${icon('back','chevron')}</button><h3 class="section-label">Account</h3><div class="stack compact">${row('Personal Information','', 'person','personal')}${row('Security & Privacy','', 'shield','security')}${row('Connected Devices','', 'device','devices')}</div><h3 class="section-label">Preferences</h3><div class="stack compact">${row('Reminders','', 'bell','preferences')}${row('Notifications','', 'bell','preferences')}</div><button class="portal-switch" data-role="doctor">Switch to Doctor Portal</button><img class="official-logo" src="assets/red-vital-logo.png" alt="Red Vital official logo" />`, 'profile'); }
function doctorDashboard(){ return shell(`<div class="doctor-head"><div class="doctor-top"><button class="icon-btn">${icon('menu')}</button><button class="icon-btn">${icon('bell')}</button></div><h2>Hello, Dr. Carlos</h2><p>Professional Panel</p><div class="stats"><button data-open="patients"><strong>24</strong><small>Active Patients</small></button><button data-open="consultations"><strong>6</strong><small>Consultations Today</small></button><button data-open="notes"><strong>3</strong><small>Pending</small></button></div></div><div class="dash-body"><div class="section-head"><h3>Recent Patients</h3><button data-open="patients">View all</button></div>${[['👨🏽','Carmita Pech','May 12, 2024'],['👨🏻','José Martín','May 10, 2024'],['👩🏻','Maria Gutiérrez','May 9, 2024']].map(p=>`<article class="patient-row">${avatar(p[0])}<span><strong>${p[1]}</strong><small>Last visit: ${p[2]}</small></span><button data-open="patient">View</button></article>`).join('')}<button class="primary wide new-patient" data-open="note">${icon('plus')} New Patient / Note</button><button class="portal-switch" data-role="patient">Return to Patient App</button></div>`, false, 'doctor-shell'); }
function generic(title, body){ return shell(`${topBar(title,{back:true})}<section class="generic">${body}</section>`, false); }
function records(title){ const map={Allergies:[['Penicillin','Severe reaction','Confirmed'],['Shellfish','Moderate reaction','Confirmed']],Medications:[['Amoxicillin','500 mg · Twice daily','Active'],['Vitamin D','1000 IU · Daily','Active'],['Cetirizine','10 mg · As needed','Active']], 'Medical History':[['Annual physical','May 12, 2024','Complete'],['Pediatric consultation','Feb 03, 2024','Complete'],['Flu symptoms','Nov 18, 2023','Complete']], 'Test Results':[['Complete blood count','May 10, 2024','Normal'],['Lipid panel','May 10, 2024','Review'],['Metabolic panel','Jan 22, 2024','Normal']],Vaccinations:[['Influenza','Oct 11, 2025','Up to date'],['COVID-19','Sep 02, 2025','Up to date'],['Tetanus','Jun 14, 2022','Up to date']]}; return generic(title,`<div class="record-summary"><span>${icon('health')}</span><h2>${map[title].length}</h2><p>${title.toLowerCase()} on record</p></div><div class="stack">${map[title].map(x=>`<article class="record"><div><strong>${x[0]}</strong><small>${x[1]}</small></div><span>${x[2]}</span></article>`).join('')}</div><button class="primary wide" data-open="add-record">${icon('plus')} Add record</button>`); }
function modalScreen(name){
  const content={
    'secure-link':['Generate secure link','Choose what to share, set an expiration, and create an encrypted link.','Create secure link'],
    temporary:['Temporary access','Allow a trusted person access for 24 hours, 3 days, or 7 days.','Grant temporary access'],
    download:['Download PDF','Create a password-protected copy of your current health record.','Prepare PDF'],
    'share-now':['Share your records','Select a secure link or show a one-time QR code to the recipient.','Generate QR code'],
    appointment:['Book Appointment','Dr. Mariana López · Select an available time that works for you.','Confirm appointment'],
    'new-post':['New Community Post','Ask a health-related question. Do not include private medical information.','Publish post'],
    note:['New Clinical Note','Create a secure note in the selected patient record.','Save note'],
    'add-record':['Add Health Record','Enter the record information and attach supporting documents if needed.','Save record']
  }[name] || ['Details','Your information is securely stored and controlled by you.','Done'];
  return `<div class="modal-wrap" data-dismiss><section class="modal" role="dialog"><div class="grab"></div><h2>${content[0]}</h2><p>${content[1]}</p>${name==='share-now'?`<div class="qr">${icon('qr')}</div>`:`<label class="field"><span>Details</span><input placeholder="Enter information" /></label>`}<button class="primary wide" data-confirm="${name}">${content[2]}</button><button class="text-btn" data-dismiss>Cancel</button></section></div>`;
}
function conversation(){ return generic('Dr. Mariana López',`<div class="conversation"><span class="date">Today</span><p class="bubble in">Hello Carmita, I reviewed your latest results. Everything looks good.</p><p class="bubble out">Thank you, doctor. Is there anything I should follow up on?</p><p class="bubble in">Continue your current medication and schedule a routine follow-up in three months.</p></div><form class="composer"><input placeholder="Message..."/><button class="primary" aria-label="Send">↑</button></form>`); }
function render(){ let html; if(state.role==='doctor' && state.screen==='home') html=doctorDashboard(); else { const views={home,health,share,community,doctors:doctorsView,'doctor-profile':doctorProfile,messages,notifications,profile,conversation}; html=(views[state.screen]||(()=>generic('Red Vital','<h2>Your health, securely connected.</h2>')))(); if(state.screen.startsWith('records:')) html=records(state.screen.split(':')[1]); } document.querySelector('#app').innerHTML=html+(state.modal?modalScreen(state.modal):''); bind(); }
function go(screen){ state.screen=screen; state.modal=null; if(['home','messages','notifications','profile'].includes(screen)) state.tab=screen; window.scrollTo(0,0); render(); }
function toast(msg){ const t=document.querySelector('#toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2200); }
function bind(){
  document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{ const x=b.dataset.open; if(['health','share','community','doctors','conversation'].includes(x)||x.startsWith('records:')) go(x); else {state.modal=x;render();} });
  document.querySelectorAll('[data-doctor]').forEach(b=>b.onclick=()=>{state.selectedDoctor=+b.dataset.doctor;go('doctor-profile')});
  document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>go(state.screen==='doctor-profile'?'doctors':'home'));
  document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{state.role=b.dataset.role;state.screen='home';state.tab='home';render()});
  document.querySelectorAll('[data-dismiss]').forEach(b=>b.onclick=e=>{if(e.target===b){state.modal=null;render();}});
  document.querySelectorAll('[data-confirm]').forEach(b=>b.onclick=()=>{state.modal=null;render();toast('Saved securely')});
  document.querySelectorAll('.composer').forEach(f=>f.onsubmit=e=>{e.preventDefault();toast('Message sent securely')});
  const ds=document.querySelector('[data-doctor-search]'); if(ds) ds.oninput=()=>filterCards(ds.value,'.doctor-card');
  const cs=document.querySelector('[data-community-search]'); if(cs) cs.oninput=()=>filterCards(cs.value,'.post');
}
function filterCards(q,sel){document.querySelectorAll(sel).forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(q.toLowerCase()));}
render();
