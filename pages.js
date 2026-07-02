// =============================================
// BARANGAY SYSTEM - PAGES (pages.js)
// =============================================

const Pages = (() => {

 // ========== DASHBOARD ==========
 function dashboard(user) {
 const el = document.getElementById('page-content');
 if (user.role === 'resident') residentDashboard(user, el);
 else staffAdminDashboard(user, el);
 }

 function residentDashboard(user, el) {
 const myReqs = DB.Requests.byResident(user.id);
 const active = myReqs.filter(r => !['completed','rejected'].includes(r.status));
 const completed = myReqs.filter(r => r.status === 'completed');
 const notifs = DB.Notifications.forUser(user.id).slice(0,3);
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text">
 <h2>Good day, ${user.fullName.split(' ')[0]}!</h2>
 <p>Here's a summary of your document requests.</p>
 </div>
 <button class="btn btn-primary" onclick="App.navigate('new-request')">New Request</button>
 </div>
 <div class="stats-grid">
 <div class="stat-card"><div class="stat-icon blue"></div><div><div class="stat-value">${myReqs.length}</div><div class="stat-label">Total Requests</div></div></div>
 <div class="stat-card"><div class="stat-icon yellow"></div><div><div class="stat-value">${active.length}</div><div class="stat-label">Active Requests</div></div></div>
 <div class="stat-card"><div class="stat-icon green"></div><div><div class="stat-value">${completed.length}</div><div class="stat-label">Completed</div></div></div>
 <div class="stat-card"><div class="stat-icon cyan"></div><div><div class="stat-value">${DB.Notifications.unreadCount(user.id)}</div><div class="stat-label">Unread Notifications</div></div></div>
 </div>
 <div class="grid-2" style="gap:20px">
 <div class="card">
 <div class="card-header"><span class="card-title">Recent Requests</span><button class="btn btn-sm btn-outline" onclick="App.navigate('my-requests')">View All</button></div>
 <div class="table-wrap">
 ${myReqs.length === 0
 ? '<div class="empty-state" style="padding:32px"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><h4>No requests yet</h4><p>Submit your first request today</p></div>'
 : `<table><thead><tr><th>Tracking #</th><th>Document</th><th>Status</th><th>Date</th></tr></thead><tbody>
 ${myReqs.slice(0,5).map(r=>`<tr>
 <td><span style="font-family:monospace;font-size:0.8rem;font-weight:700;color:var(--primary)">${r.trackingNum}</span></td>
 <td>${r.docType}</td>
 <td>${UI.statusBadge(r.status)}</td>
 <td style="font-size:0.8rem;color:var(--text-muted)">${UI.formatDate(r.submittedAt)}</td>
 </tr>`).join('')}
 </tbody></table>`}
 </div>
 </div>
 <div class="card">
 <div class="card-header"><span class="card-title">Recent Notifications</span></div>
 <div class="card-body">
 ${notifs.length === 0
 ? '<div class="empty-state"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><p>No notifications</p></div>'
 : notifs.map(n=>`
 <div style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)">
 <div style="width:8px;height:8px;border-radius:50%;background:${n.read?'var(--border)':'var(--primary)'};margin-top:6px;flex-shrink:0"></div>
 <div><p style="font-size:0.85rem">${n.message}</p><span style="font-size:0.75rem;color:var(--text-muted)">${n.createdAt}</span></div>
 </div>`).join('')}
 </div>
 </div>
 </div>`;
 }

 function staffAdminDashboard(user, el) {
 const stats = DB.Requests.stats();
 const recentReqs = DB.Requests.all().slice(-5).reverse();
 const pendingVerify = DB.Users.pendingVerification();
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text">
 <h2>Dashboard</h2>
 <p>Overview of barangay document requests and activity.</p>
 </div>
 ${user.role==='admin'?'<button class="btn btn-primary" onclick="App.navigate(\'users\')">Manage Users</button>':''}
 </div>
 <div class="stats-grid">
 <div class="stat-card"><div class="stat-icon blue"></div><div><div class="stat-value">${stats.total}</div><div class="stat-label">Total Requests</div></div></div>
 <div class="stat-card"><div class="stat-icon yellow"></div><div><div class="stat-value">${stats.review+stats.submitted+stats.incomplete}</div><div class="stat-label">Pending Review</div></div></div>
 <div class="stat-card"><div class="stat-icon green"></div><div><div class="stat-value">${stats.completed}</div><div class="stat-label">Completed</div></div></div>
 <div class="stat-card"><div class="stat-icon red"></div><div><div class="stat-value">${stats.rejected}</div><div class="stat-label">Rejected</div></div></div>
 <div class="stat-card"><div class="stat-icon cyan"></div><div><div class="stat-value">${stats.ready}</div><div class="stat-label">Ready for Pickup</div></div></div>
 <div class="stat-card"><div class="stat-icon yellow"></div><div><div class="stat-value">${pendingVerify.length}</div><div class="stat-label">Pending Verification</div></div></div>
 </div>
 <div class="grid-2" style="gap:20px">
 <div class="card">
 <div class="card-header"><span class="card-title">Recent Requests</span><button class="btn btn-sm btn-outline" onclick="App.navigate('requests')">View All</button></div>
 <div class="table-wrap">
 <table><thead><tr><th>Tracking #</th><th>Resident</th><th>Document</th><th>Status</th></tr></thead><tbody>
 ${recentReqs.map(r=>`<tr>
 <td><span style="font-family:monospace;font-size:0.78rem;font-weight:700;color:var(--primary)">${r.trackingNum}</span></td>
 <td style="font-size:0.85rem">${r.residentName}</td>
 <td style="font-size:0.82rem">${r.docType}</td>
 <td>${UI.statusBadge(r.status)}</td>
 </tr>`).join('')}
 </tbody></table>
 </div>
 </div>
 <div class="card">
 <div class="card-header"><span class="card-title">Requests by Status</span></div>
 <div class="card-body" id="stats-chart"></div>
 </div>
 </div>`;
 UI.renderBarChart('stats-chart', [
 {label:'Submitted', value:stats.submitted, color:'#3a6a8a'},
 {label:'Under Review', value:stats.review, color:'#a05a00'},
 {label:'Incomplete', value:stats.incomplete, color:'#8c2b23'},
 {label:'Approved', value:stats.approved, color:'#2f6b3a'},
 {label:'Processing', value:stats.processing, color:'#5b4b8a'},
 {label:'Ready', value:stats.ready, color:'#205e73'},
 {label:'Completed', value:stats.completed, color:'#1f4d28'},
 {label:'Rejected', value:stats.rejected, color:'#6e211b'},
 ]);
 }

 // ========== NEW REQUEST (RESIDENT) ==========
 function newRequest(user) {
 const el = document.getElementById('page-content');
 let step = 1, selectedDoc = null, selectedPurpose = '', selectedDate = null, uploadedFiles = [], ratingVal = 0;
 let pendingRequest = null;

 function render() {
 const steps = ['Select Document','Fill Form','Upload Files','Schedule','Confirm'];
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>New Request</h2><p>Submit a new barangay document request.</p></div>
 </div>
 <div class="card" style="max-width:760px;margin:0 auto">
 <div class="card-body">
 <div class="wizard-steps">
 ${steps.map((s,i) => {
 const n = i+1;
 let cls = n < step ? 'done' : (n === step ? 'active' : '');
 return `<div class="wizard-step ${cls}">
 <div class="wizard-step-inner">
 <div class="wizard-num">${n < step ? '✓' : n}</div>
 <div class="wizard-label">${s}</div>
 </div>
 </div>${i < steps.length-1 ? '<div class="wizard-line '+(n < step ? 'done' : '')+'"></div>' : ''}`;
 }).join('')}
 </div>
 <div id="wizard-body"></div>
 </div>
 </div>`;
 renderStep();
 }

 function renderStep() {
 const body = document.getElementById('wizard-body');
 if (step === 1) {
 body.innerHTML = `
 <h3 style="font-family:var(--font-display);font-size:1rem;font-weight:700;margin-bottom:16px">Select Document Type</h3>
 <div class="doc-grid">
 ${DB.DocTypes.map(dt=>`
 <div class="doc-type-card ${selectedDoc&&selectedDoc.id===dt.id?'selected':''}" onclick="window._selectDoc('${dt.id}')">
 <div class="doc-icon">${dt.icon}</div>
 <div class="doc-name">${dt.name}</div>
 <div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px">~${dt.processingDays} day(s)</div>
 </div>`).join('')}
 </div>
 <div class="d-flex justify-between align-center mt-24">
 <div></div>
 <button class="btn btn-primary" onclick="window._nextStep()" ${!selectedDoc?'disabled':''}>Next →</button>
 </div>`;
 window._selectDoc = (id) => {
 const dup = DB.Requests.checkDuplicate(user.id, DB.DocTypes.find(d=>d.id===id).name);
 if (dup) { UI.toast('You already have a pending request for this document type!','warning',4000); return; }
 selectedDoc = DB.DocTypes.find(d => d.id === id);
 renderStep();
 };
 }
 else if (step === 2) {
 body.innerHTML = `
 <h3 style="font-family:var(--font-display);font-size:1rem;font-weight:700;margin-bottom:4px">${selectedDoc.icon} ${selectedDoc.name}</h3>
 <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:20px">Please fill in the request details below.</p>
 <div class="form-group">
 <label>Requesting For *</label>
 <input class="form-control" id="req-name" value="${user.fullName}" readonly style="background:var(--bg)"/>
 </div>
 <div class="form-row">
 <div class="form-group">
 <label>Address</label>
 <input class="form-control" id="req-address" value="${user.address}" readonly style="background:var(--bg)"/>
 </div>
 <div class="form-group">
 <label>Contact Number</label>
 <input class="form-control" id="req-contact" value="${user.contact}" readonly style="background:var(--bg)"/>
 </div>
 </div>
 <div class="form-group">
 <label>Purpose *</label>
 <select class="form-control" id="req-purpose">
 <option value="">Select purpose...</option>
 ${selectedDoc.purposes.map(p=>`<option value="${p}" ${selectedPurpose===p?'selected':''}>${p}</option>`).join('')}
 </select>
 </div>
 <div class="form-group">
 <label>Additional Notes (Optional)</label>
 <textarea class="form-control" id="req-notes" rows="3" placeholder="Any special instructions or additional information..."></textarea>
 </div>
 <div class="card" style="background:var(--bg);border-color:var(--border)">
 <div class="card-body">
 <p style="font-weight:700;font-size:0.85rem;margin-bottom:10px">Requirements Checklist</p>
 <ul class="checklist">
 ${selectedDoc.requirements.map(r=>`<li class="required">${r}</li>`).join('')}
 </ul>
 <p style="font-size:0.78rem;color:var(--text-muted);margin-top:8px"> Estimated processing: <strong>${selectedDoc.processingDays} working day(s)</strong></p>
 </div>
 </div>
 <div class="d-flex justify-between mt-24">
 <button class="btn btn-outline" onclick="window._prevStep()">← Back</button>
 <button class="btn btn-primary" onclick="window._nextStep()">Next →</button>
 </div>`;
 }
 else if (step === 3) {
 body.innerHTML = `
 <h3 style="font-family:var(--font-display);font-size:1rem;font-weight:700;margin-bottom:4px">Upload Requirements</h3>
 <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:16px">Upload the required documents for your request.</p>
 <div class="upload-zone" id="upload-zone">
 <div class="upload-icon"></div>
 <p><strong>Click to upload</strong> or drag & drop files here</p>
 <p style="font-size:0.78rem;margin-top:4px">Accepted: JPG, PNG, PDF (Max 5MB each)</p>
 <input type="file" id="upload-input" multiple accept=".jpg,.jpeg,.png,.pdf" style="display:none"/>
 </div>
 <div class="file-list" id="file-list"></div>
 <div class="alert alert-info mt-16" style="font-size:0.82rem">
 ℹ For this system demo, file uploads are simulated. In production, files would be uploaded to a secure server.
 </div>
 <div class="d-flex justify-between mt-24">
 <button class="btn btn-outline" onclick="window._prevStep()">← Back</button>
 <button class="btn btn-primary" onclick="window._nextStep()">Next →</button>
 </div>`;
 const uploader = UI.initUploadZone('upload-zone','upload-input','file-list');
 window._getUploadFiles = () => uploader ? uploader.getFiles() : [];
 }
 else if (step === 4) {
 body.innerHTML = `
 <h3 style="font-family:var(--font-display);font-size:1rem;font-weight:700;margin-bottom:4px">Schedule Pickup</h3>
 <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:16px">Select your preferred document claiming schedule.</p>
 <div id="cal-container"></div>
 <div id="selected-date-info" style="margin-top:12px;font-size:0.85rem;color:var(--text-secondary)">
 ${selectedDate ? `<div class="alert alert-success">Selected: <strong>${UI.formatDate(selectedDate)}</strong></div>` : '<p>Please select a date from the calendar above.</p>'}
 </div>
 <div class="d-flex justify-between mt-24">
 <button class="btn btn-outline" onclick="window._prevStep()">← Back</button>
 <button class="btn btn-primary" onclick="window._nextStep()" ${!selectedDate?'disabled':''}>Next →</button>
 </div>`;
 UI.renderCalendar('cal-container', selectedDate, (date) => {
 selectedDate = date;
 const info = document.getElementById('selected-date-info');
 if (info) info.innerHTML = `<div class="alert alert-success">Selected: <strong>${UI.formatDate(date)}</strong></div>`;
 document.querySelector('.wizard-step.active + .wizard-line + .wizard-step .btn, [onclick*="_nextStep"]') && renderStep();
 // re-enable next button
 const nextBtn = document.querySelector('#wizard-body .btn-primary');
 if (nextBtn) nextBtn.disabled = false;
 });
 }
 else if (step === 5) {
 const purpose = document.getElementById('req-purpose') ? document.getElementById('req-purpose').value : selectedPurpose;
 if (purpose) selectedPurpose = purpose;
 const trackingNum = DB.Requests.nextTrackingNum();
 const estDate = new Date();
 estDate.setDate(estDate.getDate() + selectedDoc.processingDays);
 body.innerHTML = `
 <h3 style="font-family:var(--font-display);font-size:1rem;font-weight:700;margin-bottom:16px">Review & Confirm</h3>
 <div class="card" style="background:var(--bg)">
 <div class="card-body">
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em">Document Type</div><div style="font-weight:600;margin-top:2px">${selectedDoc.icon} ${selectedDoc.name}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em">Purpose</div><div style="font-weight:600;margin-top:2px">${selectedPurpose||'Not specified'}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em">Pickup Date</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(selectedDate)}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em">Est. Completion</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(estDate.toISOString().split('T')[0])}</div></div>
 </div>
 </div>
 </div>
 <div class="alert alert-warning mt-16">Once submitted, you will receive a tracking number. Make sure all details are correct before confirming.
 </div>
 <div class="d-flex justify-between mt-24">
 <button class="btn btn-outline" onclick="window._prevStep()">← Back</button>
 <button class="btn btn-primary" onclick="window._submitRequest('${trackingNum}','${estDate.toISOString().split('T')[0]}')">Submit Request</button>
 </div>`;
 window._submitRequest = (tNum, estDate) => {
 const purpose = selectedPurpose;
 const queueNum = DB.Appointments.book(selectedDate);
 const req = {
 id: DB.Requests.nextId(),
 trackingNum: tNum,
 residentId: user.id,
 residentName: user.fullName,
 docType: selectedDoc.name,
 purpose: purpose,
 status: 'submitted',
 submittedAt: new Date().toISOString().split('T')[0],
 updatedAt: new Date().toISOString().split('T')[0],
 notes: '',
 staffId: null, staffName: null,
 appointmentDate: selectedDate,
 queueNum: queueNum,
 files: ['(demo upload)'],
 qrCode: null,
 estimatedCompletion: estDate,
 completedAt: null, rating: null, feedback: null, feedbackAt: null
 };
 DB.Requests.save(req);
 DB.Notifications.add({ userId: user.id, type: 'submitted', read: false,
 message: 'Your request ' + tNum + ' for ' + selectedDoc.name + ' has been submitted successfully.' });
 el.innerHTML = `
 <div style="max-width:560px;margin:40px auto;text-align:center">
 <div style="font-size:4rem;margin-bottom:16px"></div>
 <h2 style="font-family:var(--font-display);font-size:1.4rem;font-weight:800;margin-bottom:8px">Request Submitted!</h2>
 <p style="color:var(--text-secondary);margin-bottom:24px">Your document request has been submitted. Please save your tracking number.</p>
 <div class="tracking-num" style="margin-bottom:20px">
 <span class="num-text">${tNum}</span>
 <span class="copy-btn" onclick="navigator.clipboard.writeText('${tNum}');UI.toast('Copied!','success')">Copy</span>
 </div>
 <div class="card">
 <div class="card-body" style="text-align:left">
 <p><strong>Document:</strong> ${selectedDoc.name}</p>
 <p><strong>Pickup Date:</strong> ${UI.formatDate(selectedDate)}</p>
 <p><strong>Queue Number:</strong> <span style="font-size:1.1rem;font-weight:800;color:var(--primary)">#${queueNum}</span></p>
 <p><strong>Est. Completion:</strong> ${UI.formatDate(estDate)}</p>
 </div>
 </div>
 <div class="d-flex gap-8 mt-24" style="justify-content:center">
 <button class="btn btn-outline" onclick="App.navigate('my-requests')">View My Requests</button>
 <button class="btn btn-primary" onclick="App.navigate('new-request')">Submit Another</button>
 </div>
 </div>`;
 };
 }
 }

 window._nextStep = () => {
 if (step === 2) {
 const purpose = document.getElementById('req-purpose').value;
 if (!purpose) { UI.toast('Please select a purpose.','warning'); return; }
 selectedPurpose = purpose;
 }
 if (step < 5) { step++; renderStep(); }
 };
 window._prevStep = () => { if (step > 1) { step--; renderStep(); } };
 render();
 }

 // ========== MY REQUESTS (RESIDENT) ==========
 function myRequests(user) {
 const el = document.getElementById('page-content');
 const reqs = DB.Requests.byResident(user.id).reverse();
 let filterStatus = 'all', search = '';

 function render() {
 let filtered = reqs.filter(r => {
 const matchStatus = filterStatus === 'all' || r.status === filterStatus;
 const matchSearch = !search || r.trackingNum.toLowerCase().includes(search) || r.docType.toLowerCase().includes(search);
 return matchStatus && matchSearch;
 });
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>My Requests</h2><p>Track all your submitted document requests.</p></div>
 <button class="btn btn-primary" onclick="App.navigate('new-request')">New Request</button>
 </div>
 <div class="card">
 <div class="card-header" style="flex-wrap:wrap;gap:10px">
 <div class="search-bar">
 <span class="search-icon"></span>
 <input placeholder="Search tracking # or document..." oninput="window._myReqSearch(this.value)"/>
 </div>
 <div class="filter-tabs">
 ${['all','submitted','review','approved','processing','ready','completed','rejected'].map(s=>
 `<div class="filter-tab ${filterStatus===s?'active':''}" onclick="window._myReqFilter('${s}')">${s==='all'?'All':DB.StatusLabels?.[s]||s}</div>`).join('')}
 </div>
 </div>
 <div class="table-wrap">
 ${filtered.length === 0
 ? '<div class="empty-state" style="padding:40px"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><h4>No requests found</h4></div>'
 : `<table><thead><tr><th>Tracking #</th><th>Document</th><th>Purpose</th><th>Status</th><th>Submitted</th><th>Action</th></tr></thead><tbody>
 ${filtered.map(r=>`<tr>
 <td><span style="font-family:monospace;font-size:0.8rem;font-weight:700;color:var(--primary)">${r.trackingNum}</span></td>
 <td style="font-size:0.85rem;font-weight:500">${r.docType}</td>
 <td style="font-size:0.82rem;color:var(--text-muted)">${r.purpose||'—'}</td>
 <td>${UI.statusBadge(r.status)}</td>
 <td style="font-size:0.8rem;color:var(--text-muted)">${UI.formatDate(r.submittedAt)}</td>
 <td><button class="btn btn-sm btn-outline" onclick="window._viewRequest('${r.id}')">View</button></td>
 </tr>`).join('')}
 </tbody></table>`}
 </div>
 </div>`;

 window._myReqFilter = (s) => { filterStatus = s; render(); };
 window._myReqSearch = (v) => { search = v.toLowerCase(); render(); };
 window._viewRequest = (id) => showRequestDetail(id, user);
 }
 render();
 }

 function showRequestDetail(reqId, user) {
 const req = DB.Requests.find(reqId);
 if (!req) return;
 const statusLabels = {submitted:'Submitted',review:'Under Review',incomplete:'Requirements Incomplete',
 approved:'Approved',processing:'Processing',ready:'Ready for Pickup',completed:'Completed',rejected:'Rejected'};
 const canFeedback = req.status==='completed' && req.residentId===user.id && !req.rating;
 const canSchedule = req.status==='approved' && !req.appointmentDate && user.role==='resident';

 const modalHtml = `
 <div class="modal-overlay" id="req-detail-modal">
 <div class="modal modal-lg">
 <div class="modal-header">
 <h3>Request Details</h3>
 <button class="modal-close" onclick="UI.closeModal('req-detail-modal')">✕</button>
 </div>
 <div class="modal-body">
 <div class="d-flex justify-between align-center mb-16" style="flex-wrap:wrap;gap:8px">
 <div class="tracking-num" style="flex:1;min-width:200px">
 <span class="num-text">${req.trackingNum}</span>
 <span class="copy-btn" onclick="navigator.clipboard.writeText('${req.trackingNum}');UI.toast('Copied!','success')">Copy</span>
 </div>
 <div>${UI.statusBadge(req.status)}</div>
 </div>
 ${UI.progressTracker(req.status)}
 <div class="grid-2 mt-16" style="gap:12px">
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Document Type</div><div style="font-weight:600;margin-top:2px">${req.docType}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Purpose</div><div style="font-weight:600;margin-top:2px">${req.purpose||'—'}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Submitted</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(req.submittedAt)}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Est. Completion</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(req.estimatedCompletion)}</div></div>
 ${req.appointmentDate?`<div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Pickup Date</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(req.appointmentDate)}</div></div>`:''}
 ${req.queueNum?`<div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Queue Number</div><div style="font-weight:800;font-size:1.2rem;color:var(--primary);margin-top:2px">#${req.queueNum}</div></div>`:''}
 </div>
 ${req.notes?`<div class="alert alert-warning mt-16"><strong>Staff Note:</strong> ${req.notes}</div>`:''}
 ${req.qrCode?`
 <div class="qr-container mt-16">
 <div class="qr-box">${UI.generateQRSVG(req.trackingNum)}</div>
 <p style="font-size:0.82rem;color:var(--text-muted)">Scan this QR code for document verification</p>
 </div>`:''} 
 ${canFeedback?`
 <div class="card mt-16" style="background:var(--bg)">
 <div class="card-body">
 <p style="font-weight:700;margin-bottom:12px">Rate our service</p>
 <div id="star-rating-container"></div>
 <div class="form-group mt-12">
 <label>Feedback (optional)</label>
 <textarea class="form-control" id="feedback-text" rows="2" placeholder="Share your experience..."></textarea>
 </div>
 <button class="btn btn-primary btn-sm mt-8" onclick="window._submitFeedback('${req.id}')">Submit Feedback</button>
 </div>
 </div>`:''}
 ${req.rating?`<div class="alert alert-success mt-16">You rated this service ${req.rating}/5 stars. Thank you for your feedback!</div>`:''}
 </div>
 <div class="modal-footer">
 <button class="btn btn-outline" onclick="UI.closeModal('req-detail-modal')">Close</button>
 </div>
 </div>
 </div>`;

 document.getElementById('req-detail-modal')?.remove();
 document.body.insertAdjacentHTML('beforeend', modalHtml);
 UI.openModal('req-detail-modal');

 if (canFeedback) {
 const starControl = UI.renderStarRating('star-rating-container');
 window._submitFeedback = (reqId) => {
 const rating = window._starRate ? (window._getRating ? window._getRating() : 0) : 0;
 const text = document.getElementById('feedback-text').value;
 if (!starControl || starControl.getRating() === 0) { UI.toast('Please select a star rating.','warning'); return; }
 const r = DB.Requests.find(reqId);
 r.rating = starControl.getRating();
 r.feedback = text;
 r.feedbackAt = new Date().toLocaleDateString();
 DB.Requests.save(r);
 UI.toast('Thank you for your feedback!','success');
 UI.closeModal('req-detail-modal');
 };
 }
 }

 // ========== TRACK REQUEST ==========
 function track(user) {
 const el = document.getElementById('page-content');
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>Track Request</h2><p>Enter your tracking number to check the status of your request.</p></div>
 </div>
 <div class="card" style="max-width:600px;margin:0 auto">
 <div class="card-body">
 <div class="form-group">
 <label>Tracking Number</label>
 <input class="form-control" id="track-input" placeholder="e.g. BRGY-2026-0001" style="font-family:monospace;font-size:1rem;letter-spacing:0.05em"/>
 </div>
 <button class="btn btn-primary btn-block" onclick="window._doTrack()">Track Request</button>
 </div>
 </div>
 <div id="track-result" style="max-width:600px;margin:16px auto"></div>`;

 window._doTrack = () => {
 const num = document.getElementById('track-input').value.trim().toUpperCase();
 const req = DB.Requests.findByTracking(num);
 const resultEl = document.getElementById('track-result');
 if (!req) {
 resultEl.innerHTML = '<div class="alert alert-danger">No request found with that tracking number. Please check and try again.</div>';
 return;
 }
 // Only show to owner or staff/admin
 if (user.role === 'resident' && req.residentId !== user.id) {
 resultEl.innerHTML = '<div class="alert alert-danger">You are not authorized to view this request.</div>';
 return;
 }
 resultEl.innerHTML = `
 <div class="card">
 <div class="card-header"><span class="card-title">Request Status</span>${UI.statusBadge(req.status)}</div>
 <div class="card-body">
 <div class="tracking-num mb-16"><span class="num-text">${req.trackingNum}</span></div>
 ${UI.progressTracker(req.status)}
 <div class="grid-2 mt-16" style="gap:12px">
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Resident</div><div style="font-weight:600;margin-top:2px">${req.residentName}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Document</div><div style="font-weight:600;margin-top:2px">${req.docType}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Submitted</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(req.submittedAt)}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Last Updated</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(req.updatedAt)}</div></div>
 </div>
 ${req.notes?`<div class="alert alert-warning mt-12"> ${req.notes}</div>`:''}
 ${req.status==='ready'?`<div class="alert alert-success mt-12">Your document is ready for pickup${req.appointmentDate?' on '+UI.formatDate(req.appointmentDate):''}! Bring a valid ID.</div>`:''}
 </div>
 </div>`;
 };
 }

 // ========== REQUEST MANAGEMENT (STAFF/ADMIN) ==========
 function requests(user) {
 const el = document.getElementById('page-content');
 let filterStatus = 'all', search = '';

 function render() {
 let allReqs = DB.Requests.all().reverse();
 let filtered = allReqs.filter(r => {
 const matchStatus = filterStatus === 'all' || r.status === filterStatus;
 const matchSearch = !search || r.trackingNum.toLowerCase().includes(search)
 || r.residentName.toLowerCase().includes(search)
 || r.docType.toLowerCase().includes(search);
 return matchStatus && matchSearch;
 });
 const stats = DB.Requests.stats();
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>Request Management</h2><p>Review and process all barangay document requests.</p></div>
 </div>
 <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));margin-bottom:20px">
 <div class="stat-card"><div class="stat-icon blue"></div><div><div class="stat-value">${stats.total}</div><div class="stat-label">Total</div></div></div>
 <div class="stat-card"><div class="stat-icon yellow"></div><div><div class="stat-value">${stats.submitted+stats.review}</div><div class="stat-label">Pending</div></div></div>
 <div class="stat-card"><div class="stat-icon red"></div><div><div class="stat-value">${stats.incomplete}</div><div class="stat-label">Incomplete</div></div></div>
 <div class="stat-card"><div class="stat-icon green"></div><div><div class="stat-value">${stats.approved}</div><div class="stat-label">Approved</div></div></div>
 <div class="stat-card"><div class="stat-icon cyan"></div><div><div class="stat-value">${stats.ready}</div><div class="stat-label">Ready</div></div></div>
 <div class="stat-card"><div class="stat-icon green"></div><div><div class="stat-value">${stats.completed}</div><div class="stat-label">Completed</div></div></div>
 </div>
 <div class="card">
 <div class="card-header" style="flex-wrap:wrap;gap:10px">
 <div class="search-bar">
 <span class="search-icon"></span>
 <input placeholder="Search tracking #, resident, document..." oninput="window._reqSearch(this.value)"/>
 </div>
 <div class="filter-tabs">
 ${['all','submitted','review','incomplete','approved','processing','ready','completed','rejected'].map(s=>
 `<div class="filter-tab ${filterStatus===s?'active':''}" onclick="window._reqFilter('${s}')">${s==='all'?'All':s.charAt(0).toUpperCase()+s.slice(1)}</div>`).join('')}
 </div>
 </div>
 <div class="table-wrap">
 ${filtered.length===0
 ? '<div class="empty-state" style="padding:40px"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><h4>No requests found</h4></div>'
 : `<table><thead><tr><th>Tracking #</th><th>Resident</th><th>Document</th><th>Purpose</th><th>Status</th><th>Submitted</th><th>Actions</th></tr></thead><tbody>
 ${filtered.map(r=>`<tr>
 <td><span style="font-family:monospace;font-size:0.8rem;font-weight:700;color:var(--primary)">${r.trackingNum}</span></td>
 <td style="font-size:0.85rem;font-weight:500">${r.residentName}</td>
 <td style="font-size:0.82rem">${r.docType}</td>
 <td style="font-size:0.8rem;color:var(--text-muted)">${r.purpose||'—'}</td>
 <td>${UI.statusBadge(r.status)}</td>
 <td style="font-size:0.8rem;color:var(--text-muted)">${UI.formatDate(r.submittedAt)}</td>
 <td><div class="d-flex gap-8">
 <button class="btn btn-sm btn-outline" onclick="window._staffViewReq('${r.id}')">Review</button>
 </div></td>
 </tr>`).join('')}
 </tbody></table>`}
 </div>
 </div>`;

 window._reqFilter = (s) => { filterStatus = s; render(); };
 window._reqSearch = (v) => { search = v.toLowerCase(); render(); };
 window._staffViewReq = (id) => showStaffRequestModal(id, user, render);
 }
 render();
 }

 function showStaffRequestModal(reqId, staffUser, onUpdate) {
 const req = DB.Requests.find(reqId);
 if (!req) return;
 const statusOptions = ['submitted','review','incomplete','approved','processing','ready','completed','rejected'];

 const html = `
 <div class="modal-overlay" id="staff-req-modal">
 <div class="modal modal-lg">
 <div class="modal-header">
 <h3>Review Request — ${req.trackingNum}</h3>
 <button class="modal-close" onclick="UI.closeModal('staff-req-modal')">✕</button>
 </div>
 <div class="modal-body">
 <div class="d-flex justify-between align-center mb-16" style="flex-wrap:wrap;gap:8px">
 <div class="tracking-num" style="flex:1;min-width:180px"><span class="num-text">${req.trackingNum}</span></div>
 ${UI.statusBadge(req.status)}
 </div>
 ${UI.progressTracker(req.status)}
 <div class="grid-2 mt-16" style="gap:12px">
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Resident</div><div style="font-weight:600;margin-top:2px">${req.residentName}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Document Type</div><div style="font-weight:600;margin-top:2px">${req.docType}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Purpose</div><div style="font-weight:600;margin-top:2px">${req.purpose||'—'}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Submitted</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(req.submittedAt)}</div></div>
 ${req.appointmentDate?`<div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Pickup Date</div><div style="font-weight:600;margin-top:2px">${UI.formatDate(req.appointmentDate)}</div></div>`:''}
 ${req.queueNum?`<div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Queue #</div><div style="font-weight:800;font-size:1.2rem;color:var(--primary);margin-top:2px">#${req.queueNum}</div></div>`:''}
 </div>
 <div class="form-group mt-16">
 <label>Update Status</label>
 <select class="form-control" id="status-select">
 ${statusOptions.map(s=>`<option value="${s}" ${req.status===s?'selected':''}>${s.charAt(0).toUpperCase()+s.slice(1).replace(/-/g,' ')}</option>`).join('')}
 </select>
 </div>
 <div class="form-group">
 <label>Notes / Remarks</label>
 <textarea class="form-control" id="staff-notes" rows="3" placeholder="Add remarks for the resident (e.g., missing documents, additional requirements)...">${req.notes||''}</textarea>
 </div>
 ${req.status==='approved'||req.status==='completed'?`
 <div class="form-group">
 <label>Generate QR Code</label>
 <div style="display:flex;align-items:center;gap:12px">
 ${req.qrCode
 ? `<div class="qr-box">${UI.generateQRSVG(req.trackingNum)}</div>`
 : `<button class="btn btn-outline btn-sm" onclick="window._genQR('${req.id}','${req.trackingNum}')">Generate QR Code</button>`}
 </div>
 </div>`:''}
 <div class="alert alert-info" style="font-size:0.82rem">Uploaded files: ${req.files?.join(', ')||'None'}
 </div>
 </div>
 <div class="modal-footer">
 <button class="btn btn-outline" onclick="UI.closeModal('staff-req-modal')">Cancel</button>
 <button class="btn btn-primary" onclick="window._saveReqStatus('${req.id}')">Save Changes</button>
 </div>
 </div>
 </div>`;

 document.getElementById('staff-req-modal')?.remove();
 document.body.insertAdjacentHTML('beforeend', html);
 UI.openModal('staff-req-modal');

 window._genQR = (reqId, trackingNum) => {
 const r = DB.Requests.find(reqId);
 r.qrCode = trackingNum;
 DB.Requests.save(r);
 UI.toast('QR Code generated!', 'success');
 showStaffRequestModal(reqId, staffUser, onUpdate);
 };

 window._saveReqStatus = (reqId) => {
 const newStatus = document.getElementById('status-select').value;
 const notes = document.getElementById('staff-notes').value;
 const r = DB.Requests.find(reqId);
 const oldStatus = r.status;
 r.status = newStatus;
 r.notes = notes;
 r.staffId = staffUser.id;
 r.staffName = staffUser.fullName;
 r.updatedAt = new Date().toISOString().split('T')[0];
 if (newStatus === 'completed') r.completedAt = new Date().toISOString().split('T')[0];
 if (newStatus === 'approved' || newStatus === 'completed') r.qrCode = r.qrCode || r.trackingNum;
 DB.Requests.save(r);
 DB.Logs.add({ staffId: staffUser.id, staffName: staffUser.fullName, action: 'status_updated_to_' + newStatus,
 requestId: r.id, trackingNum: r.trackingNum });
 if (newStatus !== oldStatus) {
 const notifMsgs = {
 approved: 'Your request ' + r.trackingNum + ' has been approved.',
 rejected: 'Your request ' + r.trackingNum + ' has been rejected.' + (notes?' Reason: '+notes:''),
 incomplete: 'Request ' + r.trackingNum + ' needs additional requirements. ' + notes,
 ready: 'Your document ' + r.trackingNum + ' is ready for pickup!',
 completed: 'Your request ' + r.trackingNum + ' has been completed.',
 };
 if (notifMsgs[newStatus]) {
 DB.Notifications.add({ userId: r.residentId, type: newStatus, read: false, message: notifMsgs[newStatus], requestId: r.id });
 }
 }
 UI.toast('Request updated successfully!', 'success');
 UI.closeModal('staff-req-modal');
 if (onUpdate) onUpdate();
 };
 }

 // ========== USER MANAGEMENT (ADMIN) ==========
 function users(user) {
 if (user.role !== 'admin') { document.getElementById('page-content').innerHTML='<div class="alert alert-danger">Access denied.</div>'; return; }
 const el = document.getElementById('page-content');
 let filterRole = 'all', search = '';

 function render() {
 let allUsers = DB.Users.all();
 let filtered = allUsers.filter(u => {
 const matchRole = filterRole === 'all' || u.role === filterRole;
 const matchSearch = !search || u.fullName.toLowerCase().includes(search) || u.username.toLowerCase().includes(search);
 return matchRole && matchSearch;
 });
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>User Management</h2><p>Manage all system users and roles.</p></div>
 <button class="btn btn-primary" onclick="window._addStaffModal()">Add Staff</button>
 </div>
 <div class="card">
 <div class="card-header" style="flex-wrap:wrap;gap:10px">
 <div class="search-bar">
 <span class="search-icon"></span>
 <input placeholder="Search name or username..." oninput="window._userSearch(this.value)"/>
 </div>
 <div class="filter-tabs">
 ${['all','admin','staff','resident'].map(r=>`<div class="filter-tab ${filterRole===r?'active':''}" onclick="window._userFilter('${r}')">${r.charAt(0).toUpperCase()+r.slice(1)}</div>`).join('')}
 </div>
 </div>
 <div class="table-wrap">
 <table><thead><tr><th>Name</th><th>Username</th><th>Role</th><th>Purok</th><th>Status</th><th>Verified</th><th>Joined</th><th>Actions</th></tr></thead><tbody>
 ${filtered.map(u=>`<tr>
 <td>
 <div class="d-flex align-center gap-8">
 <div class="user-avatar" style="width:32px;height:32px;font-size:0.75rem;background:${u.role==='admin'?'var(--primary)':u.role==='staff'?'#d946ef':'var(--accent)'}">${UI.initials(u.fullName)}</div>
 <div><div style="font-weight:600;font-size:0.875rem">${u.fullName}</div><div style="font-size:0.75rem;color:var(--text-muted)">${u.email||''}</div></div>
 </div>
 </td>
 <td style="font-family:monospace;font-size:0.82rem">${u.username}</td>
 <td>${UI.statusBadge(u.role)}</td>
 <td style="font-size:0.82rem;color:var(--text-muted)">${u.purok||'—'}</td>
 <td>${UI.statusBadge(u.status||'active')}</td>
 <td>${u.verified?'<span style="color:var(--success)">Yes</span>':'<span style="color:var(--danger)">No</span>'}</td>
 <td style="font-size:0.8rem;color:var(--text-muted)">${UI.formatDate(u.createdAt)}</td>
 <td><div class="d-flex gap-8">
 <button class="btn btn-sm btn-outline" onclick="window._editUser('${u.id}')">Edit</button>
 ${u.id!==user.id?`<button class="btn btn-sm btn-danger" onclick="window._deleteUser('${u.id}','${u.fullName}')">Del</button>`:''}
 </div></td>
 </tr>`).join('')}
 </tbody></table>
 </div>
 </div>`;

 window._userFilter = (r) => { filterRole = r; render(); };
 window._userSearch = (v) => { search = v.toLowerCase(); render(); };
 window._deleteUser = (id, name) => {
 UI.confirm(`Delete user "${name}"? This cannot be undone.`, () => {
 DB.Users.delete(id); UI.toast('User deleted.','success'); render();
 });
 };
 window._editUser = (id) => showEditUserModal(id, render);
 window._addStaffModal = () => showAddStaffModal(render);
 }
 render();
 }

 function showEditUserModal(userId, onUpdate) {
 const u = DB.Users.find(userId);
 if (!u) return;
 const html = `
 <div class="modal-overlay" id="edit-user-modal">
 <div class="modal">
 <div class="modal-header"><h3>Edit User — ${u.fullName}</h3><button class="modal-close" onclick="UI.closeModal('edit-user-modal')">✕</button></div>
 <div class="modal-body">
 <div class="form-group"><label>Full Name</label><input class="form-control" id="eu-name" value="${u.fullName}"/></div>
 <div class="form-group"><label>Email</label><input class="form-control" id="eu-email" value="${u.email||''}"/></div>
 <div class="form-group"><label>Contact</label><input class="form-control" id="eu-contact" value="${u.contact||''}"/></div>
 <div class="form-row">
 <div class="form-group"><label>Role</label>
 <select class="form-control" id="eu-role">
 <option value="resident" ${u.role==='resident'?'selected':''}>Resident</option>
 <option value="staff" ${u.role==='staff'?'selected':''}>Staff</option>
 <option value="admin" ${u.role==='admin'?'selected':''}>Admin</option>
 </select>
 </div>
 <div class="form-group"><label>Status</label>
 <select class="form-control" id="eu-status">
 <option value="active" ${u.status==='active'?'selected':''}>Active</option>
 <option value="inactive" ${u.status==='inactive'?'selected':''}>Inactive</option>
 <option value="pending" ${u.status==='pending'?'selected':''}>Pending</option>
 </select>
 </div>
 </div>
 <div class="form-group"><label>Verified</label>
 <select class="form-control" id="eu-verified">
 <option value="true" ${u.verified?'selected':''}>Yes</option>
 <option value="false" ${!u.verified?'selected':''}>No</option>
 </select>
 </div>
 </div>
 <div class="modal-footer">
 <button class="btn btn-outline" onclick="UI.closeModal('edit-user-modal')">Cancel</button>
 <button class="btn btn-primary" onclick="window._saveEditUser('${userId}')">Save Changes</button>
 </div>
 </div>
 </div>`;
 document.getElementById('edit-user-modal')?.remove();
 document.body.insertAdjacentHTML('beforeend', html);
 UI.openModal('edit-user-modal');
 window._saveEditUser = (id) => {
 const u = DB.Users.find(id);
 u.fullName = document.getElementById('eu-name').value;
 u.email = document.getElementById('eu-email').value;
 u.contact = document.getElementById('eu-contact').value;
 u.role = document.getElementById('eu-role').value;
 u.status = document.getElementById('eu-status').value;
 u.verified = document.getElementById('eu-verified').value === 'true';
 u.initials = UI.initials(u.fullName);
 DB.Users.save(u);
 UI.toast('User updated!','success');
 UI.closeModal('edit-user-modal');
 if (onUpdate) onUpdate();
 };
 }

 function showAddStaffModal(onUpdate) {
 const html = `
 <div class="modal-overlay" id="add-staff-modal">
 <div class="modal">
 <div class="modal-header"><h3>Add Staff Account</h3><button class="modal-close" onclick="UI.closeModal('add-staff-modal')">✕</button></div>
 <div class="modal-body">
 <div class="form-row">
 <div class="form-group"><label>Full Name *</label><input class="form-control" id="as-name" placeholder="Maria Santos"/></div>
 <div class="form-group"><label>Username *</label><input class="form-control" id="as-user" placeholder="maria123"/></div>
 </div>
 <div class="form-row">
 <div class="form-group"><label>Password *</label><input class="form-control" id="as-pass" type="password"/></div>
 <div class="form-group"><label>Email</label><input class="form-control" id="as-email" type="email"/></div>
 </div>
 <div class="form-row">
 <div class="form-group"><label>Contact</label><input class="form-control" id="as-contact" placeholder="09XXXXXXXXX"/></div>
 <div class="form-group"><label>Role</label>
 <select class="form-control" id="as-role">
 <option value="staff">Staff</option>
 <option value="admin">Admin</option>
 </select>
 </div>
 </div>
 </div>
 <div class="modal-footer">
 <button class="btn btn-outline" onclick="UI.closeModal('add-staff-modal')">Cancel</button>
 <button class="btn btn-primary" onclick="window._saveNewStaff()">Create Account</button>
 </div>
 </div>
 </div>`;
 document.getElementById('add-staff-modal')?.remove();
 document.body.insertAdjacentHTML('beforeend', html);
 UI.openModal('add-staff-modal');
 window._saveNewStaff = () => {
 const fullName = document.getElementById('as-name').value.trim();
 const username = document.getElementById('as-user').value.trim();
 const password = document.getElementById('as-pass').value;
 const role = document.getElementById('as-role').value;
 if (!fullName||!username||!password) { UI.toast('Please fill required fields.','warning'); return; }
 if (DB.Users.findByUsername(username)) { UI.toast('Username already taken.','error'); return; }
 const newUser = {
 id: DB.Users.nextId(), username, password, role, status: 'active', verified: true,
 fullName, email: document.getElementById('as-email').value,
 contact: document.getElementById('as-contact').value,
 address:'Barangay Hall', purok:'', birthDate:'', civilStatus:'', occupation:'Barangay Staff',
 createdAt: new Date().toLocaleDateString(), initials: UI.initials(fullName)
 };
 DB.Users.save(newUser);
 UI.toast('Staff account created!','success');
 UI.closeModal('add-staff-modal');
 if (onUpdate) onUpdate();
 };
 }

 // ========== ACCOUNT VERIFICATION ==========
 function verification(user) {
 const el = document.getElementById('page-content');
 function render() {
 const pending = DB.Users.pendingVerification();
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>Account Verification</h2><p>Review and verify pending resident registrations.</p></div>
 </div>
 <div class="card">
 <div class="card-header"><span class="card-title">Pending Accounts (${pending.length})</span></div>
 <div class="table-wrap">
 ${pending.length === 0
 ? '<div class="empty-state" style="padding:40px"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><h4>All accounts verified!</h4><p>No pending registrations at this time.</p></div>'
 : `<table><thead><tr><th>Name</th><th>Username</th><th>Purok</th><th>Contact</th><th>Registered</th><th>Actions</th></tr></thead><tbody>
 ${pending.map(u=>`<tr>
 <td>
 <div class="d-flex align-center gap-8">
 <div class="user-avatar" style="width:32px;height:32px;font-size:0.75rem">${UI.initials(u.fullName)}</div>
 <div><div style="font-weight:600;font-size:0.875rem">${u.fullName}</div><div style="font-size:0.75rem;color:var(--text-muted)">${u.email||''}</div></div>
 </div>
 </td>
 <td style="font-family:monospace;font-size:0.82rem">${u.username}</td>
 <td style="font-size:0.82rem">${u.purok||'—'}</td>
 <td style="font-size:0.82rem">${u.contact||'—'}</td>
 <td style="font-size:0.8rem;color:var(--text-muted)">${UI.formatDate(u.createdAt)}</td>
 <td><div class="d-flex gap-8">
 <button class="btn btn-sm btn-success" onclick="window._approveUser('${u.id}')">Approve</button>
 <button class="btn btn-sm btn-danger" onclick="window._rejectUser('${u.id}','${u.fullName}')">Reject</button>
 <button class="btn btn-sm btn-outline" onclick="window._viewUserProfile('${u.id}')">View</button>
 </div></td>
 </tr>`).join('')}
 </tbody></table>`}
 </div>
 </div>`;

 window._approveUser = (id) => {
 const u = DB.Users.find(id);
 u.verified = true; u.status = 'active';
 DB.Users.save(u);
 DB.Notifications.add({ userId: id, type: 'approved', read: false,
 message: 'Your account has been verified! You can now log in and submit requests.' });
 DB.Logs.add({ staffId: user.id, staffName: user.fullName, action: 'account_verified', requestId: null, trackingNum: null });
 UI.toast(`${u.fullName}'s account approved!`, 'success');
 render();
 };
 window._rejectUser = (id, name) => {
 UI.confirm(`Reject and delete "${name}"'s registration?`, () => {
 DB.Users.delete(id);
 UI.toast('Registration rejected and removed.', 'info');
 render();
 });
 };
 window._viewUserProfile = (id) => {
 const u = DB.Users.find(id);
 if (!u) return;
 const html = `
 <div class="modal-overlay" id="view-profile-modal">
 <div class="modal"><div class="modal-header"><h3>Resident Profile</h3><button class="modal-close" onclick="UI.closeModal('view-profile-modal')">✕</button></div>
 <div class="modal-body">
 <div style="text-align:center;margin-bottom:20px">
 <div class="profile-avatar-lg">${UI.initials(u.fullName)}</div>
 <h3 style="font-family:var(--font-display);font-weight:700">${u.fullName}</h3>
 <p style="color:var(--text-muted)">${u.purok||''}</p>
 </div>
 <div class="grid-2" style="gap:12px">
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Username</div><div style="font-weight:600">${u.username}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Contact</div><div style="font-weight:600">${u.contact||'—'}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Address</div><div style="font-weight:600">${u.address||'—'}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Birth Date</div><div style="font-weight:600">${UI.formatDate(u.birthDate)}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Civil Status</div><div style="font-weight:600">${u.civilStatus||'—'}</div></div>
 <div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Occupation</div><div style="font-weight:600">${u.occupation||'—'}</div></div>
 </div>
 </div>
 <div class="modal-footer"><button class="btn btn-outline" onclick="UI.closeModal('view-profile-modal')">Close</button></div>
 </div></div>`;
 document.getElementById('view-profile-modal')?.remove();
 document.body.insertAdjacentHTML('beforeend', html);
 UI.openModal('view-profile-modal');
 };
 }
 render();
 }

 // ========== ANALYTICS ==========
 function analytics(user) {
 const el = document.getElementById('page-content');
 const stats = DB.Requests.stats();
 const allReqs = DB.Requests.all();
 const docTypeCounts = {};
 DB.DocTypes.forEach(dt => docTypeCounts[dt.name] = 0);
 allReqs.forEach(r => { if (docTypeCounts[r.docType] !== undefined) docTypeCounts[r.docType]++; });
 const allUsers = DB.Users.all();

 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>Analytics & Reports</h2><p>Overview of barangay service performance and statistics.</p></div>
 </div>
 <div class="stats-grid">
 <div class="stat-card"><div class="stat-icon blue"></div><div><div class="stat-value">${stats.total}</div><div class="stat-label">Total Requests</div></div></div>
 <div class="stat-card"><div class="stat-icon green"></div><div><div class="stat-value">${stats.completed}</div><div class="stat-label">Completed</div></div></div>
 <div class="stat-card"><div class="stat-icon red"></div><div><div class="stat-value">${stats.rejected}</div><div class="stat-label">Rejected</div></div></div>
 <div class="stat-card"><div class="stat-icon blue"></div><div><div class="stat-value">${allUsers.filter(u=>u.role==='resident').length}</div><div class="stat-label">Residents</div></div></div>
 <div class="stat-card"><div class="stat-icon yellow"></div><div><div class="stat-value">${allUsers.filter(u=>!u.verified).length}</div><div class="stat-label">Pending Verification</div></div></div>
 <div class="stat-card"><div class="stat-icon green"></div><div><div class="stat-value">${(()=>{const rated=allReqs.filter(r=>r.rating);return rated.length?((rated.reduce((a,r)=>a+r.rating,0)/rated.length).toFixed(1)):'-'})()}</div><div class="stat-label">Avg. Rating</div></div></div>
 </div>
 <div class="grid-2" style="gap:20px">
 <div class="card">
 <div class="card-header"><span class="card-title">Requests by Status</span></div>
 <div class="card-body" id="status-chart"></div>
 </div>
 <div class="card">
 <div class="card-header"><span class="card-title">Requests by Document Type</span></div>
 <div class="card-body" id="doctype-chart"></div>
 </div>
 </div>
 <div class="card mt-16">
 <div class="card-header"><span class="card-title">Service Feedback Summary</span></div>
 <div class="card-body">
 ${allReqs.filter(r=>r.rating).length === 0
 ? '<div class="empty-state"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><p>No feedback submitted yet.</p></div>'
 : `<div class="table-wrap"><table><thead><tr><th>Tracking #</th><th>Resident</th><th>Document</th><th>Rating</th><th>Feedback</th></tr></thead><tbody>
 ${allReqs.filter(r=>r.rating).map(r=>`<tr>
 <td style="font-family:monospace;font-size:0.8rem;font-weight:700;color:var(--primary)">${r.trackingNum}</td>
 <td style="font-size:0.85rem">${r.residentName}</td>
 <td style="font-size:0.82rem">${r.docType}</td>
 <td>${''.repeat(r.rating)} <span style="color:var(--text-muted);font-size:0.78rem">(${r.rating}/5)</span></td>
 <td style="font-size:0.82rem;color:var(--text-secondary)">${r.feedback||'—'}</td>
 </tr>`).join('')}
 </tbody></table></div>`}
 </div>
 </div>`;

 UI.renderBarChart('status-chart', [
 {label:'Submitted',value:stats.submitted},{label:'Review',value:stats.review},
 {label:'Incomplete',value:stats.incomplete,color:'#8c2b23'},
 {label:'Approved',value:stats.approved,color:'#2f6b3a'},
 {label:'Processing',value:stats.processing,color:'#5b4b8a'},
 {label:'Ready',value:stats.ready,color:'#205e73'},
 {label:'Completed',value:stats.completed,color:'#1f4d28'},
 {label:'Rejected',value:stats.rejected,color:'#6e211b'},
 ]);
 UI.renderBarChart('doctype-chart', Object.entries(docTypeCounts).map(([label,value])=>({label,value})));
 }

 // ========== ACTIVITY LOGS ==========
 function logs(user) {
 const el = document.getElementById('page-content');
 const allLogs = DB.Logs.all();
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>Activity Logs</h2><p>Audit trail of all staff actions and system events.</p></div>
 </div>
 <div class="card">
 <div class="card-header"><span class="card-title">All Activity (${allLogs.length})</span></div>
 <div class="table-wrap">
 ${allLogs.length === 0
 ? '<div class="empty-state" style="padding:40px"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><h4>No activity logs yet</h4></div>'
 : `<table><thead><tr><th>Timestamp</th><th>Staff</th><th>Action</th><th>Tracking #</th></tr></thead><tbody>
 ${allLogs.map(log=>`<tr>
 <td style="font-size:0.8rem;color:var(--text-muted);white-space:nowrap">${log.timestamp}</td>
 <td style="font-size:0.85rem;font-weight:500">${log.staffName||'System'}</td>
 <td><span class="badge" style="background:rgba(26,79,138,0.08);color:var(--primary);font-size:0.72rem">${log.action.replace(/_/g,' ')}</span></td>
 <td style="font-family:monospace;font-size:0.8rem;font-weight:700;color:var(--primary)">${log.trackingNum||'—'}</td>
 </tr>`).join('')}
 </tbody></table>`}
 </div>
 </div>`;
 }

 // ========== NOTIFICATIONS ==========
 function notifications(user) {
 const el = document.getElementById('page-content');
 const notifs = DB.Notifications.forUser(user.id);
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>Notifications</h2><p>All your system notifications.</p></div>
 ${notifs.some(n=>!n.read)?`<button class="btn btn-outline" onclick="DB.Notifications.markAllRead('${user.id}');App.navigate('notifications')">Mark All Read</button>`:''}
 </div>
 <div class="card">
 ${notifs.length === 0
 ? '<div class="empty-state" style="padding:60px"><div class="empty-icon"><svg class="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/></svg></div><h4>No notifications yet</h4><p>You are all caught up!</p></div>'
 : notifs.map(n=>`
 <div class="notif-item ${!n.read?'unread':''}" style="padding:16px 20px" onclick="DB.Notifications.markRead('${n.id}');App.navigate('notifications')">
 <div class="notif-dot-item"></div>
 <div class="notif-item-text" style="flex:1">
 <p style="font-size:0.9rem">${n.message}</p>
 <span>${n.createdAt}</span>
 </div>
 ${!n.read?'<span style="font-size:0.72rem;color:var(--primary);font-weight:700;background:rgba(26,79,138,0.08);padding:2px 8px;border-radius:99px">NEW</span>':''}
 </div>`).join('')}
 </div>`;
 UI.renderNotifPanel(user.id);
 }

 // ========== PROFILE ==========
 function profile(user) {
 const el = document.getElementById('page-content');
 el.innerHTML = `
 <div class="page-header">
 <div class="page-header-text"><h2>My Profile</h2><p>View and update your personal information.</p></div>
 </div>
 <div class="grid-2" style="gap:20px;max-width:900px">
 <div class="card">
 <div class="card-body" style="text-align:center;padding:32px">
 <div class="profile-avatar-lg">${UI.initials(user.fullName)}</div>
 <h3 style="font-family:var(--font-display);font-weight:700;font-size:1.1rem">${user.fullName}</h3>
 <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:8px">${user.purok||'Barangay'}</p>
 ${UI.statusBadge(user.role)}
 <div class="mt-16" style="text-align:left">
 <div style="display:flex;flex-direction:column;gap:10px">
 <div class="d-flex justify-between"><span style="color:var(--text-muted);font-size:0.82rem">Username:</span><span style="font-weight:600;font-family:monospace">${user.username}</span></div>
 <div class="d-flex justify-between"><span style="color:var(--text-muted);font-size:0.82rem">Contact:</span><span style="font-weight:600">${user.contact||'—'}</span></div>
 <div class="d-flex justify-between"><span style="color:var(--text-muted);font-size:0.82rem">Civil Status:</span><span style="font-weight:600">${user.civilStatus||'—'}</span></div>
 <div class="d-flex justify-between"><span style="color:var(--text-muted);font-size:0.82rem">Occupation:</span><span style="font-weight:600">${user.occupation||'—'}</span></div>
 <div class="d-flex justify-between"><span style="color:var(--text-muted);font-size:0.82rem">Member since:</span><span style="font-weight:600">${UI.formatDate(user.createdAt)}</span></div>
 </div>
 </div>
 </div>
 </div>
 <div class="card">
 <div class="card-header"><span class="card-title">Edit Profile</span></div>
 <div class="card-body">
 <div class="form-group"><label>Full Name</label><input class="form-control" id="p-name" value="${user.fullName}"/></div>
 <div class="form-group"><label>Email</label><input class="form-control" id="p-email" type="email" value="${user.email||''}"/></div>
 <div class="form-group"><label>Contact Number</label><input class="form-control" id="p-contact" value="${user.contact||''}"/></div>
 <div class="form-group"><label>Address</label><input class="form-control" id="p-address" value="${user.address||''}"/></div>
 <div class="form-group"><label>Occupation</label><input class="form-control" id="p-occ" value="${user.occupation||''}"/></div>
 <button class="btn btn-primary btn-block" onclick="window._saveProfile()">Save Changes</button>
 <div class="divider mt-16"><span>Security</span></div>
 <div class="form-group"><label>New Password</label><input class="form-control" id="p-newpass" type="password" placeholder="Leave blank to keep current"/></div>
 <div class="form-group"><label>Confirm New Password</label><input class="form-control" id="p-confpass" type="password" placeholder="Repeat new password"/></div>
 <button class="btn btn-outline btn-block" onclick="window._changePassword()">Change Password</button>
 </div>
 </div>
 </div>`;

 window._saveProfile = () => {
 const u = DB.Users.find(user.id);
 u.fullName = document.getElementById('p-name').value.trim() || u.fullName;
 u.email = document.getElementById('p-email').value.trim();
 u.contact = document.getElementById('p-contact').value.trim();
 u.address = document.getElementById('p-address').value.trim();
 u.occupation = document.getElementById('p-occ').value.trim();
 u.initials = UI.initials(u.fullName);
 DB.Users.save(u);
 sessionStorage.setItem('brgy_session', JSON.stringify({ id: u.id, role: u.role }));
 UI.toast('Profile updated successfully!', 'success');
 App.navigate('profile');
 };
 window._changePassword = () => {
 const np = document.getElementById('p-newpass').value;
 const cp = document.getElementById('p-confpass').value;
 if (!np) { UI.toast('Please enter a new password.','warning'); return; }
 if (np !== cp) { UI.toast('Passwords do not match.','error'); return; }
 if (np.length < 6) { UI.toast('Password must be at least 6 characters.','warning'); return; }
 const u = DB.Users.find(user.id);
 u.password = np;
 DB.Users.save(u);
 UI.toast('Password changed successfully!','success');
 };
 }

 return { dashboard, newRequest, myRequests, track, requests, users, verification, analytics, logs, notifications, profile };
})();
