(() => {const SUPABASE_URL = "https://nkrrxscilqvkjvxcxcix.supabase.co";

const SUPABASE_KEY = "sb_publishable_uUtXhmwC3uY4uYmfgM1cMQ_H6SBtDMA";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
        let cloudStudent = null;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const STORE = "studentPathway_v1";
  const demo = {
    students: [{id:"2bca12",username:"2BCA12",password:"student123",name:"Hemant Singh Thagunna",email:"hemant@example.com",phone:"+977 98XXXXXXXX",address:"Mahendranagar, Nepal",program:"BCA",semester:3,batch:"Combined",roll:"2BCA12"}],
    tasks: [
      {id:1,type:"Assignments",title:"Js assignment",due:"2026-12-08",marks:13,status:"To do",detail:"Complete the JavaScript variables, conditions and DOM exercises."},
      {id:2,type:"Assignments",title:"Operating System notes",due:"2026-12-16",marks:10,status:"To do",detail:"Prepare concise notes on process scheduling."},
      {id:3,type:"Exams",title:"Unit two test",due:"2026-12-20",marks:25,status:"To do",detail:"Revise the topics covered in Unit 2."},
      {id:4,type:"Assignments",title:"HTML practical",due:"2026-12-04",marks:10,status:"Submitted",detail:"HTML practical work submitted."}
    ],
    messages: [
      {id:1,category:"Notices",title:"Exam scheduled: Unit two test",body:"The Unit two test is scheduled for December 20. Please check your course materials.",time:"Today",read:false,tag:"NEW UPDATE"},
      {id:2,category:"Required",title:"New assignment: Js assignment",body:"A JavaScript assignment has been added. Please review the due date and instructions.",time:"Yesterday",read:false,tag:"ACTION REQUIRED"},
      {id:3,category:"Documents",title:"Result published: Unit 1",body:"Your Unit 1 result is available in the results section.",time:"2 days ago",read:false,tag:"NEW UPDATE"},
      {id:4,category:"Notices",title:"Welcome to Student Pathway",body:"This is your demo student portal. Your sample data is stored in this browser.",time:"Earlier",read:true,tag:"SYSTEM UPDATE"}
    ],
    subjects: {
      3:[["CMP 215","Object Oriented Programming using Java",69],["CMP 221","System Analysis and Project Management",72],["CMP 227","Data Structure and Algorithms",64],["CMP 230","Operating System",70],["CMP 380","Web Technologies I",69]],
      2:[["CMP 115","Programming Fundamentals",82],["CMP 121","Computer Organization",76],["MTH 120","Mathematics II",68]],
      1:[["CMP 101","Introduction to Information Technology",90],["CMP 105","C Programming",78],["MTH 110","Mathematics I",74]]
    },
    attendance:82.5, progress:70, pendingLeave:0, leaveRequests:[]
  };
  let state = loadState();
  let currentView = "home", academicTab="Subjects", taskType="Assignments", taskFilter="All", inboxFilter="All";
  let deferredPrompt = null;
  function loadState(){try{return {...demo,...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch{return structuredClone(demo)}}
  function save(){localStorage.setItem(STORE,JSON.stringify(state));updateBadges()}
  function currentUser(){
  return cloudStudent || state.students.find(s=>s.id===state.session) || state.students[0];
}
  function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
  function initials(name){return (name||"S").split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()}
 function showAuth(which) {
  $("#auth-screen").classList.toggle("hidden", which !== "login");
  $("#register-screen").classList.toggle("hidden", which !== "register");
  $("#app-shell").classList.add("hidden");
}
 function showApp() {
  showAuth("app");
  $("#app-shell").classList.remove("hidden");
  setTheme(state.theme || "system");
  render();
  updateBadges();
}
  async function login(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password
    });

    if (error) throw error;

    const user = data.user;

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profileError) throw profileError;

    cloudStudent = {
      id: user.id,
      username: profile.college_id,
      name: profile.full_name,
      email: profile.email,
      program: "BCA",
      semester: 1,
      batch: "New student",
      roll: profile.college_id,
      phone: "",
      address: ""
    };

    showApp();
    toast("Login successful!");

  } catch (error) {
    toast(error.message);
  }
}

   
 async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    toast(error.message);
    return;
  }

  cloudStudent = null;
  showAuth("login");
  toast("You have logged out.");
}async function loadCloudProfile() {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    cloudStudent = null;
    showAuth("login");
    return;
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    toast(error.message);
    showAuth("login");
    return;
  }

  cloudStudent = {
    id: user.id,
    username: profile.college_id,
    name: profile.full_name,
    email: profile.email,
    program: "BCA",
    semester: 1,
    batch: "New student",
    roll: profile.college_id,
    phone: "",
    address: ""
  };

  showApp();
}
  function navigate(view){currentView=view;render();$$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));window.scrollTo({top:0,behavior:"smooth"})}
  function pageHead(title,sub,extra=""){return `<div class="page-heading"><div><p class="eyebrow">${title.toUpperCase()}</p><h2>${sub}</h2></div>${extra}</div>`}
  function ring(p){return `<svg class="ring" viewBox="0 0 100 100" aria-label="${p}% progress"><circle cx="50" cy="50" r="41" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="50" cy="50" r="41" fill="none" stroke="var(--blue)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${2*Math.PI*41}" stroke-dashoffset="${2*Math.PI*41*(1-p/100)}" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle">${p}%</text></svg>`}
  function homeView(){const u=currentUser();const hour=new Date().getHours(),greet=hour<12?"GOOD MORNING":hour<17?"GOOD AFTERNOON":"GOOD EVENING";const tiles=[["▤","Assignments","Tasks","Assignments"],["✎","Exams","Tasks","Exams"],["▣","Results","profile","Results"],["◷","Attendance","profile","Attendance history"],["▦","Timetable","academics","Timetable"],["＋","Leave","profile","Leave requests"],["⇩","Downloads","profile","Downloads"],["✉","Inbox","inbox",""]];return `${`<section class="card welcome"><div><p class="eyebrow">${greet}, ${esc(u.name.split(" ")[0]).toUpperCase()} 👋</p><h2>Welcome back to your learning space.</h2><p>${esc(u.program)} · Semester ${u.semester} · ${esc(u.batch)}</p></div><div class="welcome-icon">🎓</div></section>`}<div class="search-box"><span>⌕</span><input id="global-search" placeholder="Search subjects, tasks and notices"></div><div id="search-results"></div><section class="card progress-card">${ring(state.progress)}<div><p class="eyebrow">YOUR PROGRESS</p><h3>Steady Progress</h3><p>You're making good progress this semester.</p><div class="bar" style="margin-top:12px"><span style="width:${state.progress}%"></span></div></div></section><div class="section-title"><h3>Quick actions</h3><span class="muted tiny">YOUR SHORTCUTS</span></div><div class="grid four">${tiles.map(([icon,label,view,sub])=>`<button class="card quick-tile" data-action="${label}" data-target="${view}" data-sub="${sub}"><span class="tile-icon">${icon}</span><span><b>${label}</b><small>Open ${label.toLowerCase()}</small></span></button>`).join("")}</div><div class="section-title"><h3>TODAY — Your day</h3><button class="text-btn" data-view="academics">View all →</button></div><div class="card schedule-empty"><span>🗓️</span><b>Your day is clear</b>No classes or events have been added for today.</div>`}
  function academicsView(){const u=currentUser();const list=state.subjects[u.semester]||[];return `${pageHead("Academics","My learning",`<select id="semester-select" class="select">${[3,2,1].map(n=>`<option value="${n}" ${+u.semester===n?"selected":""}>Semester ${n}</option>`).join("")}</select>`)}<div class="tabs">${["Subjects","Timetable","Calendar","Faculty"].map(t=>`<button data-academic-tab="${t}" class="${academicTab===t?"active":""}">${t}</button>`).join("")}</div><div class="section-title"><h3>${academicTab}</h3><span class="muted tiny">SEMESTER ${u.semester}</span></div>${academicTab==="Subjects"?`<div class="grid two">${list.map(([code,title,p])=>`<article class="card subject-card" data-subject="${esc(code)}"><span class="course-code">${code}</span><h3>${esc(title)}</h3><div class="bar"><span style="width:${p}%"></span></div><div class="bar-meta"><span>${p}% taught from teacher logs</span><b>${p}%</b></div></article>`).join("")}</div>`:academicTab==="Timetable"?`<div class="card empty"><b>No timetable added yet</b>Your college timetable will appear here.</div>`:academicTab==="Calendar"?`<div class="card empty"><b>Academic calendar</b>No upcoming events have been added.</div>`:`<div class="card empty"><b>Faculty directory</b>Faculty details will appear here when published by your college.</div>`}`}
  function taskView(){const tasks=state.tasks.filter(t=>t.type===taskType).filter(t=>taskFilter==="All"||t.status===taskFilter).sort((a,b)=>a.due.localeCompare(b.due));return `${pageHead("MY TASKS","Assignments & exams")}<div class="segmented">${["Assignments","Exams"].map(t=>`<button data-task-type="${t}" class="${taskType===t?"active":""}">${t}</button>`).join("")}</div><div class="filters" style="margin:13px 0 17px">${["To do","Submitted","All"].map(t=>`<button data-task-filter="${t}" class="${taskFilter===t?"active":""}">${t}</button>`).join("")}</div><div class="grid">${tasks.length?tasks.map(t=>`<article class="card task-card" data-task="${t.id}"><div class="task-icon">${t.type==="Exams"?"📝":"📚"}</div><div class="task-main"><b>${esc(t.title)}</b><p>Due ${new Date(t.due+"T00:00:00").toLocaleDateString("en",{month:"short",day:"numeric",year:"numeric"})} · ${t.marks} marks</p></div><span class="status ${statusClass(t)}">${statusLabel(t)}</span></article>`).join(""):`<div class="card empty"><b>No ${taskFilter.toLowerCase()} ${taskType.toLowerCase()}</b>Nothing to show in this category.</div>`}</div>`}
  function statusClass(t){if(t.status==="Submitted")return"submitted";return new Date(t.due+"T23:59:59")<new Date()?"late":"upcoming"}
  function statusLabel(t){if(t.status==="Submitted")return"SUBMITTED";return statusClass(t)==="late"?"LATE":"UPCOMING"}
  function inboxView(){const msgs=state.messages.filter(m=>inboxFilter==="All"||m.category===inboxFilter);return `${pageHead("COMMUNICATION","Inbox",`<button id="mark-read" class="btn secondary small">✓✓ Mark all as read</button>`)}<div class="filters" style="margin-bottom:16px">${["All","Notices","Documents","Required"].map(t=>`<button data-inbox-filter="${t}" class="${inboxFilter===t?"active":""}">${t}</button>`).join("")}</div><div class="grid">${msgs.map(m=>`<article class="card message ${m.read?"":"unread"}" data-message="${m.id}"><div class="message-icon">🔔</div><div class="message-content"><span class="course-code">${m.tag}</span><b>${esc(m.title)}</b><p>${esc(m.body)}</p><time>${m.time} · ${m.category}</time></div>${m.read?"":'<span class="unread-dot"></span>'}</article>`).join("")||`<div class="card empty">No messages in this category.</div>`}</div>`}
  function profileView(){const u=currentUser();return `${`<section class="profile-hero"><div class="profile-photo">${initials(u.name)}</div><h2>${esc(u.name)}</h2><p>${esc(u.program)} · Semester ${u.semester} · ${esc(u.batch)}</p><p>Roll / Batch ID: ${esc(u.roll||u.username)}</p></section>`}<div class="card stats-overlap"><div class="stat"><strong>${state.attendance}%</strong><small>Attendance</small></div><div class="stat"><strong>${state.progress}%</strong><small>Progress</small></div><div class="stat"><strong>${state.pendingLeave}</strong><small>Pending leave</small></div></div><div class="grid two"><section class="card"><div class="section-title" style="margin:0 0 10px"><h3>Contact information</h3></div><div class="setting-row"><div class="setting-label"><span>✉</span><div><b>Email</b><div class="muted tiny">${esc(u.email||"Not provided")}</div></div></div></div><div class="setting-row"><div class="setting-label"><span>☎</span><div><b>Phone</b><div class="muted tiny">${esc(u.phone||"Not provided")}</div></div></div></div><div class="setting-row"><div class="setting-label"><span>⌖</span><div><b>Address</b><div class="muted tiny">${esc(u.address||"Not provided")}</div></div></div></div></section><section class="card"><h3>Appearance</h3><p class="muted tiny">Choose how Student Pathway looks.</p><div class="theme-options">${["system","light","dark"].map(t=>`<button data-theme="${t}" class="${(state.theme||"system")===t?"active":""}">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}</div><div class="setting-row"><div class="setting-label"><span>🎓</span><b>Active semester</b></div><select id="profile-semester" class="select">${[3,2,1].map(n=>`<option value="${n}" ${+u.semester===n?"selected":""}>${n}</option>`).join("")}</select></div></section></div><div class="section-title"><h3>Student services</h3></div><section class="card">${[["▦","My College ID QR"],["▣","Library"],["🎉","Events & Activities"],["☆","My reviews"],["◷","Attendance history"],["▤","Results & academic history"],["＋","Leave requests"],["🌐","University account"],["✎","Student Update"],["🔑","Change password"],["🔔","App notifications"]].map(([ic,label])=>`<div class="setting-row"><div class="setting-label"><span>${ic}</span><b>${label}</b></div><button data-profile-action="${label}">Open →</button></div>`).join("")}</section><button id="logout-button" class="btn danger full" style="margin-top:17px">↪ Log out</button>`}
  function render(){const u=currentUser();$("#top-title").textContent=({home:"Overview",academics:"Academics",tasks:"My tasks",inbox:"Inbox",profile:"Profile"})[currentView];$("#side-name").textContent=u.name.split(" ")[0];$("#side-avatar").textContent=initials(u.name);$("#top-avatar").textContent=initials(u.name);const views={home:homeView,academics:academicsView,tasks:taskView,inbox:inboxView,profile:profileView};$("#view-container").innerHTML=views[currentView]();$$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView));updateBadges()}
  function modal(title,body,actions=""){const root=$("#modal-root");root.innerHTML=`<div class="modal-backdrop"><section class="modal"><div class="modal-head"><h3>${title}</h3><button class="modal-close" aria-label="Close">×</button></div>${body}${actions?`<div class="modal-actions">${actions}</div>`:""}</section></div>`;$(".modal-close",root).onclick=closeModal;$(".modal-backdrop",root).onclick=e=>{if(e.target.classList.contains("modal-backdrop"))closeModal()}}
  function closeModal(){$("#modal-root").innerHTML=""}
  function actionModal(label){if(label==="Leave requests"){modal("Apply for leave",`<form id="leave-form" class="form-stack"><label>Leave type<select class="field" name="type"><option>Personal</option><option>Medical</option><option>Family</option></select></label><label>From<input class="field" type="date" name="from" required></label><label>To<input class="field" type="date" name="to" required></label><label>Reason<textarea class="field" name="reason" rows="3" required></textarea></label><button class="btn primary" type="submit">Submit request</button></form>`);return}
    const descriptions={"My College ID QR":"Student ID: "+currentUser().roll+" · Demo ID card. A scannable QR can be connected to a secure student ID service later.","Library":"Library catalogue and issued books will appear here.","Events & Activities":"Campus events and activities will be listed here.","My reviews":"Share feedback with your college administration.","Attendance history":`Current demo attendance: ${state.attendance}%. Detailed daily records are not connected yet.`,"Results & academic history":"Your published results and academic history will appear here.","University account":"University account linking is not configured in this demo.","Student Update":"Request an update to your student profile through your college office.","Change password":"For this browser-only demo, use the Change password form in the next release.","App notifications":"Notifications are demo messages stored in this browser."};
    modal(label,`<p class="muted">${esc(descriptions[label]||"This section is ready for college data integration.")}</p><p class="tiny muted">This is a frontend demonstration. Connect a verified college backend before using official student records.</p>`,`<button class="btn primary" id="modal-ok">Close</button>`);$("#modal-ok").onclick=closeModal}
  function showTask(id){const t=state.tasks.find(x=>x.id===id);if(!t)return;modal(t.title,`<p class="muted">${esc(t.detail)}</p><div class="setting-row"><b>Due date</b><span>${t.due}</span></div><div class="setting-row"><b>Total marks</b><span>${t.marks}</span></div><div class="setting-row"><b>Status</b><span class="status ${statusClass(t)}">${statusLabel(t)}</span></div>`,`${t.status!=="Submitted"?'<button class="btn primary" id="submit-task">Mark as submitted</button>':""}<button class="btn secondary" id="close-task">Close</button>`);$("#close-task").onclick=closeModal;const btn=$("#submit-task");if(btn)btn.onclick=()=>{t.status="Submitted";state.progress=Math.min(100,state.progress+2);save();closeModal();render();toast("Assignment marked as submitted.")}}
  function bind(){document.addEventListener("click",e=>{const nav=e.target.closest("[data-view]");if(nav){e.preventDefault();navigate(nav.dataset.view);return}const tab=e.target.closest("[data-academic-tab]");if(tab){academicTab=tab.dataset.academicTab;render();return}const tt=e.target.closest("[data-task-type]");if(tt){taskType=tt.dataset.taskType;render();return}const tf=e.target.closest("[data-task-filter]");if(tf){taskFilter=tf.dataset.taskFilter;render();return}const inf=e.target.closest("[data-inbox-filter]");if(inf){inboxFilter=inf.dataset.inboxFilter;render();return}const task=e.target.closest("[data-task]");if(task){showTask(+task.dataset.task);return}const msg=e.target.closest("[data-message]");if(msg){const m=state.messages.find(x=>x.id===+msg.dataset.message);m.read=true;save();modal(m.title,`<p>${esc(m.body)}</p><p class="muted tiny">${m.time} · ${m.category}</p>`,`<button class="btn primary" id="msg-ok">Close</button>`);$("#msg-ok").onclick=closeModal;render();return}const sub=e.target.closest("[data-subject]");if(sub){const u=currentUser(),course=(state.subjects[u.semester]||[]).find(x=>x[0]===sub.dataset.subject);modal(course[0]+" — "+course[1],`<p class="muted">Syllabus and topic progress overview.</p><div class="bar"><span style="width:${course[2]}%"></span></div><p class="tiny muted">${course[2]}% taught from teacher logs. Topic-level syllabus can be added by your college.</p>`);return}const act=e.target.closest("[data-profile-action]");if(act){actionModal(act.dataset.profileAction);return}const quick=e.target.closest("[data-action]");if(quick){if(quick.dataset.target==="profile"&&quick.dataset.sub){actionModal(quick.dataset.sub)}else{if(quick.dataset.sub==="Assignments"||quick.dataset.sub==="Exams"){taskType=quick.dataset.sub;taskFilter="All"}navigate(quick.dataset.target)}return}const th=e.target.closest("[data-theme]");if(th){setTheme(th.dataset.theme);return}});
    $("#view-container").addEventListener("change",e=>{if(e.target.id==="semester-select"||e.target.id==="profile-semester"){currentUser().semester=+e.target.value;save();render();toast("Semester updated.")}});
    $("#view-container").addEventListener("input",e=>{if(e.target.id==="global-search")searchAll(e.target.value)});
    $("#view-container").addEventListener("submit",e=>{if(e.target.id==="leave-form"){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));state.leaveRequests.push({...d,status:"Pending"});state.pendingLeave++;save();closeModal();render();toast("Leave request submitted.")}});
  document.addEventListener("click", e => {
  if (e.target.closest("#mark-read")) {
    state.messages.forEach(m => m.read = true);
    save();
    render();
    toast("All messages marked as read.");
    return;
  }

  if (e.target.closest("#logout-button, #sidebar-logout")) {
    logout();
    return;
  }

  if (e.target.closest("#theme-quick")) {
    setTheme(
      document.documentElement.dataset.theme === "dark"
        ? "light"
        : "dark"
    );
  }
});  }
  function searchAll(q){const box=$("#search-results");if(!box)return;const term=q.trim().toLowerCase();if(!term){box.innerHTML="";return}const matches=[];Object.values(state.subjects).flat().forEach(s=>{if(s.join(" ").toLowerCase().includes(term))matches.push({title:s[0]+" — "+s[1],type:"Subject"})});state.tasks.forEach(t=>{if((t.title+" "+t.detail).toLowerCase().includes(term))matches.push({title:t.title,type:"Task"})});state.messages.forEach(m=>{if((m.title+" "+m.body).toLowerCase().includes(term))matches.push({title:m.title,type:"Notice"})});box.innerHTML=`<section class="card"><b>Search results (${matches.length})</b><div class="result-list" style="margin-top:10px">${matches.length?matches.slice(0,8).map(m=>`<div class="result-item"><small class="course-code">${m.type}</small><br>${esc(m.title)}</div>`).join(""):"No matching results found."}</div></section>`}
  $("#login-form").addEventListener("submit",e=>{e.preventDefault();login($("#login-user").value.trim(),$("#login-password").value)});
 $("#register-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = $("#reg-name").value.trim();
  const username = $("#reg-id").value.trim();
  const email = $("#reg-email").value.trim();
  const password = $("#reg-password").value;

  if (!name || !username || !email || !password) {
    toast("Please fill in all fields.");
    return;
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          full_name: name,
          college_id: username
        }
      }
    });

    if (error) throw error;

    if (!data.session) {
      toast("Registration successful! Check your email to confirm your account.");
      showAuth("login");
      return;
    }

    toast("Account created successfully!");
  } catch (error) {
    toast(error.message);
  }
});
  $("#toggle-password").onclick=()=>{const p=$("#login-password");p.type=p.type==="password"?"text":"password"};
  $("#show-register").onclick=()=>showAuth("register");$("#show-login").onclick=()=>showAuth("login");
  document.addEventListener("DOMContentLoaded",()=>{});
  bind();
  supabase.auth.getSession().then(async ({ data, error }) => {
  if (error) {
    toast(error.message);
    showAuth("login");
    return;
  }

  if (data.session) {
    await loadCloudProfile();
  } else {
    cloudStudent = null;
    showAuth("login");
  }
});
  if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(err=>console.warn("Service worker registration failed",err)))}
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#install-banner").classList.remove("hidden")});
  $("#install-app").onclick=async()=>{if(!deferredPrompt){toast("Use your browser menu and choose Install app or Add to Home screen.");return}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#install-banner").classList.add("hidden")};
  $("#dismiss-install").onclick=()=>$("#install-banner").classList.add("hidden");
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if((state.theme||"system")==="system")setTheme("system")});
})();
