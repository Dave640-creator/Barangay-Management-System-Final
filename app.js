// =============================================
// BARANGAY SYSTEM - APP ROUTER (app.js)
// =============================================

const App = (() => {
 let currentUser = null;
 let currentPage = null;

 function boot() {
 currentUser = DB.Auth.current();
 if (!currentUser) { renderAuthPage('login'); return; }
 renderApp();
 }

 function renderAuthPage(view) {
 document.body.innerHTML = '';
 if (view === 'login') renderLogin();
 else if (view === 'register') renderRegister();
 else if (view === 'forgot') renderForgot();
 }

 function renderLogin() {
 document.body.innerHTML = `
 <div class="auth-page">
 <div class="auth-card">
 <div class="auth-logo">
 <div class="logo-icon">B</div>
 <h1>Barangay Request System</h1>
 <p>Web-based Document Processing & Tracking</p>
 </div>
 <h2 class="auth-title">Welcome back!</h2>
 <p class="auth-subtitle">Sign in to your account to continue.</p>
 <div id="login-error" class="alert alert-danger" style="display:none"></div>
 <div class="form-group">
 <label>Username</label>
 <input class="form-control" id="login-user" type="text" placeholder="Enter your username"/>
 </div>
 <div class="form-group">
 <label>Password</label>
 <input class="form-control" id="login-pass" type="password" placeholder="Enter your password"/>
 </div>
 <button class="btn btn-primary btn-block btn-lg" onclick="App.doLogin()" style="margin-top:8px">Sign In</button>
 <div class="divider"><span>or</span></div>
 <button class="btn btn-outline btn-block" onclick="App.renderAuthPage('register')">Create New Account</button>
 <div class="text-center mt-8"><a href="#" onclick="App.renderAuthPage('forgot')" style="font-size:0.82rem;color:var(--primary)">Forgot password?</a></div>
 <div class="mt-16" style="background:var(--bg);border-radius:var(--radius-sm);padding:12px;font-size:0.78rem;color:var(--text-muted)">
 <strong style="color:var(--text-secondary)">Demo Accounts:</strong><br>Admin: <code>admin / admin123</code> &nbsp;|&nbsp; Staff: <code>staff1 / staff123</code><br>Resident: <code>juan / juan123</code>
 </div>
 </div>
 </div>`;
 document.getElementById('login-pass').onkeydown = (e) => { if (e.key === 'Enter') App.doLogin(); };
 }

 function doLogin() {
 const username = document.getElementById('login-user').value.trim();
 const password = document.getElementById('login-pass').value;
 const errEl = document.getElementById('login-error');
 if (!username || !password) { errEl.textContent='Please fill in all fields.'; errEl.style.display='flex'; return; }
 const result = DB.Auth.login(username, password);
 if (!result.success) { errEl.textContent=result.error; errEl.style.display='flex'; return; }
 currentUser = result.user;
 renderApp();
 }

 function renderRegister() {
 document.body.innerHTML = `
 <div class="auth-page">
 <div class="auth-card" style="max-width:520px">
 <div class="auth-logo"><div class="logo-icon">B</div><h1>Barangay Request System</h1></div>
 <h2 class="auth-title">Create Account</h2>
 <p class="auth-subtitle">Register as a resident to submit document requests.</p>
 <div id="reg-error" class="alert alert-danger" style="display:none"></div>
 <div class="form-row">
 <div class="form-group"><label>Full Name *</label><input class="form-control" id="r-name" placeholder="Juan Dela Cruz"/></div>
 <div class="form-group"><label>Username *</label><input class="form-control" id="r-user" placeholder="juandc"/></div>
 </div>
 <div class="form-row">
 <div class="form-group"><label>Password *</label><input class="form-control" id="r-pass" type="password" placeholder="Min. 6 characters"/></div>
 <div class="form-group"><label>Confirm Password *</label><input class="form-control" id="r-pass2" type="password" placeholder="Repeat password"/></div>
 </div>
 <div class="form-row">
 <div class="form-group"><label>Email</label><input class="form-control" id="r-email" type="email" placeholder="juan@email.com"/></div>
 <div class="form-group"><label>Contact Number *</label><input class="form-control" id="r-contact" placeholder="09XXXXXXXXX"/></div>
 </div>
 <div class="form-group"><label>Complete Address *</label><input class="form-control" id="r-address" placeholder="House No., Street, Barangay"/></div>
 <div class="form-row">
 <div class="form-group"><label>Purok *</label>
 <select class="form-control" id="r-purok">
 <option value="">Select Purok</option>
 ${['Purok 1','Purok 2','Purok 3','Purok 4','Purok 5','Purok 6'].map(p=>'<option>'+p+'</option>').join('')}
 </select>
 </div>
 <div class="form-group"><label>Birth Date *</label><input class="form-control" id="r-bdate" type="date"/></div>
 </div>
 <div class="form-row">
 <div class="form-group"><label>Civil Status *</label>
 <select class="form-control" id="r-civil">
 <option value="">Select</option>
 <option value="single">Single</option><option value="married">Married</option>
 <option value="widowed">Widowed</option><option value="separated">Separated</option>
 </select>
 </div>
 <div class="form-group"><label>Occupation (Optional)</label><input class="form-control" id="r-occ" placeholder="e.g. Teacher"/></div>
 </div>
 <button class="btn btn-primary btn-block btn-lg" onclick="App.doRegister()" style="margin-top:8px">Create Account</button>
 <div class="text-center mt-8"><a href="#" onclick="App.renderAuthPage('login')" style="font-size:0.82rem;color:var(--primary)">Back to Login</a></div>
 </div>
 </div>`;
 }

 function doRegister() {
 const g = (id) => document.getElementById(id).value.trim();
 const fields = { fullName:g('r-name'), username:g('r-user'), password:g('r-pass'), pass2:g('r-pass2'),
 email:g('r-email'), contact:g('r-contact'), address:g('r-address'),
 purok:g('r-purok'), birthDate:g('r-bdate'), civilStatus:g('r-civil'), occupation:g('r-occ') };
 const errEl = document.getElementById('reg-error');
 if (!fields.fullName||!fields.username||!fields.password||!fields.contact||!fields.address||!fields.purok||!fields.birthDate||!fields.civilStatus) {
 errEl.textContent='Please fill in all required fields.'; errEl.style.display='flex'; return; }
 if (fields.password !== fields.pass2) { errEl.textContent='Passwords do not match.'; errEl.style.display='flex'; return; }
 if (fields.password.length < 6) { errEl.textContent='Password must be at least 6 characters.'; errEl.style.display='flex'; return; }
 const { pass2, ...data } = fields;
 const result = DB.Auth.register(data);
 if (!result.success) { errEl.textContent=result.error; errEl.style.display='flex'; return; }
 document.body.innerHTML = `
 <div class="auth-page"><div class="auth-card" style="text-align:center">
 <div style="font-size:4rem;margin-bottom:16px"></div>
 <h2 class="auth-title">Registration Submitted!</h2>
 <p style="color:var(--text-secondary);margin-bottom:24px;line-height:1.6">Your account is <strong>pending verification</strong> by barangay staff. You will be notified once approved.
 </p>
 <button class="btn btn-primary btn-block" onclick="App.renderAuthPage('login')">Back to Login</button>
 </div></div>`;
 }

 function renderForgot() {
 document.body.innerHTML = `
 <div class="auth-page"><div class="auth-card">
 <div class="auth-logo"><div class="logo-icon">B</div><h1>Password Recovery</h1></div>
 <h2 class="auth-title">Forgot Password?</h2>
 <p class="auth-subtitle">Enter your username and we'll help you recover access.</p>
 <div class="form-group"><label>Username</label><input class="form-control" id="forgot-user" placeholder="Enter your username"/></div>
 <button class="btn btn-primary btn-block" onclick="App.doForgot()">Check Account</button>
 <div class="text-center mt-8"><a href="#" onclick="App.renderAuthPage('login')" style="font-size:0.82rem;color:var(--primary)">Back to Login</a></div>
 </div></div>`;
 }

 function doForgot() {
 const username = document.getElementById('forgot-user').value.trim();
 const user = DB.Users.findByUsername(username);
 if (!user) { UI.toast('Username not found.','error'); return; }
 UI.toast('Account found: ' + user.fullName + '. Please visit the barangay hall with a valid ID to reset your password.','info',6000);
 }

 function renderApp() {
 document.body.innerHTML = '';
 const user = currentUser;
 const notifCount = DB.Notifications.unreadCount(user.id);
 const navItems = getNavItems(user.role);
 document.body.innerHTML = `
 <div class="app-layout">
 <aside class="sidebar" id="sidebar">
 <div class="sidebar-logo">
 <div class="logo-icon">B</div>
 <div class="logo-text"><h2>Brgy. System</h2><p>Document Processing</p></div>
 </div>
 <div class="sidebar-user">
 <div class="user-avatar">${UI.initials(user.fullName)}</div>
 <div class="user-info">
 <div class="user-name">${user.fullName}</div>
 <div class="user-role">${user.role.toUpperCase()}</div>
 </div>
 </div>
 <nav class="sidebar-nav" id="sidebar-nav">
 ${navItems.map(item => item.section
 ? '<div class="nav-section-title">'+item.section+'</div>'
 : '<div class="nav-item" onclick="App.navigate(\''+item.id+'\')" data-page="'+item.id+'">'
 +'<span class="nav-icon">'+UI.icon(item.icon)+'</span>'
 +'<span>'+item.label+'</span>'
 +(item.id==='notifications'&&notifCount>0?'<span class="nav-badge">'+notifCount+'</span>':'')
 +'</div>'
 ).join('')}
 </nav>
 <div class="sidebar-footer">
 <button class="btn btn-outline btn-block" onclick="App.logout()" style="font-size:0.82rem">Sign Out</button>
 </div>
 </aside>
 <div class="main-content">
 <header class="topbar">
 <div class="topbar-title" id="topbar-title">Dashboard</div>
 <div class="topbar-actions">
 <div class="notif-btn" onclick="App.toggleNotif()">
 ${UI.icon('notifications', 18)}
 <div class="notif-dot" id="notif-dot" style="${notifCount>0?'':'display:none'}"></div>
 </div>
 <div style="display:flex;align-items:center;gap:8px;padding:6px 12px;background:var(--bg);border:1.5px solid var(--border);border-radius:var(--radius-sm);">
 <div class="user-avatar" style="width:28px;height:28px;font-size:0.7rem">${UI.initials(user.fullName)}</div>
 <span style="font-size:0.82rem;font-weight:600">${user.fullName.split(' ')[0]}</span>
 </div>
 </div>
 </header>
 <div id="notif-panel" class="notif-panel"></div>
 <div id="page-content" class="page-content fade-in"></div>
 </div>
 </div>`;
 UI.renderNotifPanel(user.id);
 navigate(currentPage || 'dashboard');
 }

 function getNavItems(role) {
 const maps = {
 admin: [
 {id:'dashboard',icon:'dashboard',label:'Dashboard'},
 {section:'Management'},
 {id:'requests',icon:'requests',label:'All Requests'},
 {id:'users',icon:'users',label:'User Management'},
 {id:'verification',icon:'verification',label:'Account Verification'},
 {section:'Reports'},
 {id:'analytics',icon:'analytics',label:'Analytics'},
 {id:'logs',icon:'logs',label:'Activity Logs'},
 {section:'Account'},
 {id:'notifications',icon:'notifications',label:'Notifications'},
 {id:'profile',icon:'profile',label:'My Profile'},
 ],
 staff: [
 {id:'dashboard',icon:'dashboard',label:'Dashboard'},
 {section:'Requests'},
 {id:'requests',icon:'requests',label:'All Requests'},
 {id:'verification',icon:'verification',label:'Account Verification'},
 {section:'Reports'},
 {id:'analytics',icon:'analytics',label:'Analytics'},
 {id:'logs',icon:'logs',label:'Activity Logs'},
 {section:'Account'},
 {id:'notifications',icon:'notifications',label:'Notifications'},
 {id:'profile',icon:'profile',label:'My Profile'},
 ],
 resident: [
 {id:'dashboard',icon:'dashboard',label:'My Dashboard'},
 {section:'Requests'},
 {id:'new-request',icon:'new-request',label:'New Request'},
 {id:'my-requests',icon:'my-requests',label:'My Requests'},
 {id:'track',icon:'track',label:'Track Request'},
 {section:'Account'},
 {id:'notifications',icon:'notifications',label:'Notifications'},
 {id:'profile',icon:'profile',label:'My Profile'},
 ]
 };
 return maps[role] || maps.resident;
 }

 function navigate(pageId) {
 currentPage = pageId;
 document.querySelectorAll('.nav-item').forEach(el => {
 el.classList.toggle('active', el.dataset.page === pageId);
 });
 const content = document.getElementById('page-content');
 if (content) { content.innerHTML = ''; content.className = 'page-content fade-in'; }
 const titles = {
 dashboard:'Dashboard', requests:'Request Management', 'new-request':'Submit New Request',
 'my-requests':'My Requests', track:'Track Request', users:'User Management',
 verification:'Account Verification', analytics:'Analytics & Reports',
 logs:'Activity Logs', notifications:'Notifications', profile:'My Profile'
 };
 const titleEl = document.getElementById('topbar-title');
 if (titleEl) titleEl.textContent = titles[pageId] || pageId;
 const pageMap = {
 dashboard: Pages.dashboard, requests: Pages.requests,
 'new-request': Pages.newRequest, 'my-requests': Pages.myRequests,
 track: Pages.track, users: Pages.users, verification: Pages.verification,
 analytics: Pages.analytics, logs: Pages.logs,
 notifications: Pages.notifications, profile: Pages.profile,
 };
 if (pageMap[pageId]) pageMap[pageId](currentUser);
 else if (content) content.innerHTML = '<div class="empty-state"><div class="empty-icon"></div><h4>Coming soon</h4></div>';
 }

 function toggleNotif() {
 const panel = document.getElementById('notif-panel');
 if (panel) {
 panel.classList.toggle('show');
 if (panel.classList.contains('show')) UI.renderNotifPanel(currentUser.id);
 }
 }

 function logout() {
 UI.confirm('Are you sure you want to sign out?', () => {
 DB.Auth.logout(); currentUser = null; currentPage = null; renderAuthPage('login');
 });
 }

 return { boot, renderAuthPage, doLogin, doRegister, doForgot, navigate, toggleNotif, logout, getCurrentUser: () => currentUser };
})();
