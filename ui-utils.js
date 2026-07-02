// =============================================
// BARANGAY SYSTEM - UI UTILITIES (ui.js)
// =============================================

const UI = (() => {

 const ICON_PATHS = {
 dashboard: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.2"/>',
 requests: '<path d="M6 2.5h8l4 4V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1z"/><path d="M14 2.5V7h4.5"/><path d="M8 12h8M8 15.5h8M8 9h4"/>',
 users: '<circle cx="8.5" cy="7.5" r="3.2"/><path d="M2.5 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="8.5" r="2.6"/><path d="M15.5 12.2c2.6.3 4.5 2.4 5 5.3"/>',
 verification: '<path d="M12 2.5l7.5 3v6c0 5-3.2 8.6-7.5 10-4.3-1.4-7.5-5-7.5-10v-6l7.5-3z"/><path d="M8.7 12.2l2.3 2.3 4.3-4.7"/>',
 analytics: '<path d="M3.5 20.5h17"/><rect x="5.5" y="12" width="3.2" height="8.5"/><rect x="10.4" y="7" width="3.2" height="13.5"/><rect x="15.3" y="3.5" width="3.2" height="17"/>',
 logs: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 notifications: '<path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 14 6 10z"/><path d="M9.5 18.5a2.5 2.5 0 0 0 5 0"/>',
 profile: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/>',
 'new-request': '<path d="M6 2.5h8l4 4V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1z"/><path d="M14 2.5V7h4.5"/><path d="M9 14.2h6M12 11.2v6"/>',
 'my-requests': '<path d="M3 6.5a1 1 0 0 1 1-1h4.2l1.6 2h9.2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-12z"/>',
 track: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M19.5 19.5l-4.2-4.2"/>',
 empty: '<path d="M4 13V6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V13"/><path d="M4 13l3 6h10l3-6"/><path d="M4 13h5.2l1 2.4h3.6l1-2.4H20"/>',
 };

 function icon(name, size = 18) {
 const p = ICON_PATHS[name];
 if (!p) return '';
 return '<svg class="icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
 }

 function toast(message, type = 'info', duration = 3000) {
 let container = document.getElementById('toast-container');
 if (!container) {
 container = document.createElement('div');
 container.id = 'toast-container';
 container.className = 'toast-container';
 document.body.appendChild(container);
 }
 const icons = { success: '✓', error: '✕', warning: '!', info: 'i' };
 const t = document.createElement('div');
 t.className = `toast ${type}`;
 t.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;
 container.appendChild(t);
 setTimeout(() => {
 t.style.opacity = '0'; t.style.transform = 'translateX(20px)';
 t.style.transition = '0.3s'; setTimeout(() => t.remove(), 300);
 }, duration);
 }

 function openModal(id) {
 const el = document.getElementById(id);
 if (el) { el.classList.add('show'); document.body.style.overflow = 'hidden'; }
 }
 function closeModal(id) {
 const el = document.getElementById(id);
 if (el) { el.classList.remove('show'); document.body.style.overflow = ''; }
 }
 function closeAllModals() {
 document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
 document.body.style.overflow = '';
 }

 function confirm(message, onConfirm, onCancel) {
 const id = 'confirm-' + Date.now();
 const overlay = document.createElement('div');
 overlay.className = 'modal-overlay show';
 overlay.id = id;
 overlay.innerHTML = `
 <div class="modal" style="max-width:380px">
 <div class="modal-header"><h3>Confirm Action</h3></div>
 <div class="modal-body"><p style="color:var(--text-secondary);line-height:1.6">${message}</p></div>
 <div class="modal-footer">
 <button class="btn btn-outline" id="${id}-no">Cancel</button>
 <button class="btn btn-danger" id="${id}-yes">Confirm</button>
 </div>
 </div>`;
 document.body.appendChild(overlay);
 const cleanup = () => { overlay.remove(); document.body.style.overflow = ''; };
 document.getElementById(`${id}-yes`).onclick = () => { cleanup(); if (onConfirm) onConfirm(); };
 document.getElementById(`${id}-no`).onclick = () => { cleanup(); if (onCancel) onCancel(); };
 overlay.onclick = (e) => { if (e.target === overlay) { cleanup(); if (onCancel) onCancel(); } };
 }

 function statusBadge(status) {
 const map = {
 submitted:'badge-submitted', review:'badge-review', incomplete:'badge-incomplete',
 approved:'badge-approved', processing:'badge-processing', ready:'badge-ready',
 completed:'badge-completed', rejected:'badge-rejected', pending:'badge-pending',
 active:'badge-active', inactive:'badge-inactive', resident:'badge-resident',
 staff:'badge-staff', admin:'badge-admin'
 };
 const labels = {
 submitted:'Submitted', review:'Under Review', incomplete:'Incomplete',
 approved:'Approved', processing:'Processing', ready:'Ready for Pickup',
 completed:'Completed', rejected:'Rejected', pending:'Pending',
 active:'Active', inactive:'Inactive', resident:'Resident', staff:'Staff', admin:'Admin'
 };
 const label = labels[status] || status.charAt(0).toUpperCase() + status.slice(1);
 return `<span class="badge ${map[status] || ''}">${label}</span>`;
 }

 function progressTracker(currentStatus) {
 const steps = [
 {key:'submitted',label:'Submitted'},{key:'review',label:'Review'},
 {key:'approved',label:'Approved'},{key:'processing',label:'Processing'},
 {key:'ready',label:'Ready'},{key:'completed',label:'Completed'}
 ];
 const flow = ['submitted','review','approved','processing','ready','completed'];
 const currentIdx = flow.indexOf(currentStatus);
 return `<div class="progress-tracker">
 ${steps.map((s,i) => {
 let cls = i < currentIdx ? 'done' : (i === currentIdx ? 'active' : '');
 return `<div class="progress-step ${cls}">
 <div class="step-circle">${i < currentIdx ? '✓' : (i+1)}</div>
 <div class="step-label">${s.label}</div>
 </div>`;
 }).join('')}
 </div>`;
 }

 function formatDate(dateStr) {
 if (!dateStr) return '—';
 const d = new Date(dateStr);
 return isNaN(d) ? dateStr : d.toLocaleDateString('en-PH',{year:'numeric',month:'short',day:'numeric'});
 }

 function initials(name) {
 if (!name) return '?';
 return name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
 }

 function generateQRSVG(data) {
 const seed = data.split('').reduce((a,c) => a + c.charCodeAt(0), 0);
 const size = 10;
 let cells = '';
 for (let r = 0; r < size; r++) {
 for (let c = 0; c < size; c++) {
 const val = (seed * (r+1) * (c+1) * 31337) % 7;
 if (val < 4 || (r<3&&c<3) || (r<3&&c>6) || (r>6&&c<3)) {
 cells += `<rect x="${c*16+8}" y="${r*16+8}" width="14" height="14" fill="#14283f"/>`;
 }
 }
 }
 const corner = (x,y) => `<rect x="${x}" y="${y}" width="48" height="48" rx="4" fill="#14283f"/>
 <rect x="${x+8}" y="${y+8}" width="32" height="32" rx="2" fill="white"/>
 <rect x="${x+16}" y="${y+16}" width="16" height="16" rx="1" fill="#14283f"/>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192" width="160" height="160">
 <rect width="192" height="192" fill="white"/>
 ${cells}
 ${corner(4,4)} ${corner(140,4)} ${corner(4,140)}
 </svg>`;
 }

 function renderNotifPanel(userId) {
 const notifs = DB.Notifications.forUser(userId);
 const panel = document.getElementById('notif-panel');
 if (!panel) return;
 const unread = notifs.filter(n => !n.read).length;
 const dot = document.querySelector('.notif-dot');
 if (dot) dot.style.display = unread > 0 ? 'block' : 'none';
 const badge = document.getElementById('notif-badge');
 if (badge) { badge.textContent = unread; badge.style.display = unread > 0 ? 'inline' : 'none'; }
 panel.innerHTML = `
 <div class="notif-panel-header">
 <h4>Notifications ${unread>0?`<span style="color:var(--danger);font-size:0.8rem">(${unread} new)</span>`:''}</h4>
 ${unread>0?`<button class="btn btn-sm btn-outline" onclick="DB.Notifications.markAllRead('${userId}');UI.renderNotifPanel('${userId}')">Mark all read</button>`:''}
 </div>
 <div class="notif-items">
 ${notifs.length===0
 ? `<div class="empty-state" style="padding:24px"><div class="empty-icon">${UI.icon('empty',40)}</div><p>No notifications yet</p></div>`
 : notifs.map(n => `
 <div class="notif-item ${!n.read?'unread':''}" onclick="DB.Notifications.markRead('${n.id}');UI.renderNotifPanel('${userId}')">
 <div class="notif-dot-item"></div>
 <div class="notif-item-text">
 <p>${n.message}</p>
 <span>${n.createdAt}</span>
 </div>
 </div>`).join('')}
 </div>`;
 }

 function initUploadZone(zoneId, inputId, fileListId) {
 const zone = document.getElementById(zoneId);
 const input = document.getElementById(inputId);
 const fileList = document.getElementById(fileListId);
 if (!zone || !input) return;
 let files = [];
 function renderFiles() {
 if (!fileList) return;
 fileList.innerHTML = files.length === 0 ? '' : files.map((f,i) => `
 <div class="file-item">
 <span></span>
 <span class="file-name">${f.name}</span>
 <span class="file-size">${(f.size/1024).toFixed(1)} KB</span>
 <span class="file-remove" onclick="window._removeUploadFile(${i})">✕</span>
 </div>`).join('');
 }
 window._removeUploadFile = (i) => { files.splice(i,1); renderFiles(); };
 zone.onclick = () => input.click();
 zone.ondragover = (e) => { e.preventDefault(); zone.classList.add('dragover'); };
 zone.ondragleave = () => zone.classList.remove('dragover');
 zone.ondrop = (e) => { e.preventDefault(); zone.classList.remove('dragover'); [...e.dataTransfer.files].forEach(f => files.push(f)); renderFiles(); };
 input.onchange = () => { [...input.files].forEach(f => files.push(f)); renderFiles(); };
 return { getFiles: () => files };
 }

 function renderCalendar(containerId, selectedDate, onSelect) {
 const container = document.getElementById(containerId);
 if (!container) return;
 const today = new Date();
 let year = today.getFullYear(), month = today.getMonth();

 function render() {
 const firstDay = new Date(year,month,1).getDay();
 const daysInMonth = new Date(year,month+1,0).getDate();
 const monthName = new Date(year,month).toLocaleString('en',{month:'long',year:'numeric'});
 const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
 let html = `
 <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
 <button class="btn btn-sm btn-outline" onclick="window._calNav(-1)">‹</button>
 <span style="font-weight:700;font-size:0.9rem">${monthName}</span>
 <button class="btn btn-sm btn-outline" onclick="window._calNav(1)">›</button>
 </div>
 <div class="calendar-grid">
 ${days.map(d=>`<div class="cal-header">${d}</div>`).join('')}
 ${Array(firstDay).fill('<div class="cal-day empty"></div>').join('')}`;

 for (let d = 1; d <= daysInMonth; d++) {
 const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
 const dayDate = new Date(year,month,d);
 const isPast = dayDate < new Date(today.getFullYear(),today.getMonth(),today.getDate());
 const isWeekend = dayDate.getDay()===0||dayDate.getDay()===6;
 const slot = DB.Appointments.getSlotInfo(dateStr);
 const isSelected = selectedDate===dateStr;
 const isFull = slot.full;
 let cls = 'cal-day';
 if (isPast||isWeekend) cls += ' disabled';
 else if (isFull) cls += ' full';
 if (isSelected) cls += ' selected';
 const slotText = (!isPast&&!isWeekend) ? `<span class="slot-count">${isFull?'Full':slot.available+' left'}</span>` : '';
 const onclick = (!isPast&&!isWeekend&&!isFull) ? `onclick="window._calSelect('${dateStr}')"` : '';
 html += `<div class="${cls}" ${onclick}>${d}${slotText}</div>`;
 }
 html += '</div>';
 container.innerHTML = html;
 }

 window._calNav = (dir) => {
 month += dir;
 if (month > 11) { month=0; year++; }
 if (month < 0) { month=11; year--; }
 render();
 };
 window._calSelect = (date) => {
 selectedDate = date;
 if (onSelect) onSelect(date);
 render();
 };
 render();
 }

 function renderStarRating(containerId, onRate) {
 const container = document.getElementById(containerId);
 if (!container) return;
 let selected = 0;
 function render() {
 container.innerHTML = `<div class="star-rating">
 ${[1,2,3,4,5].map(i=>`<span class="star ${i<=selected?'active':''}"
 onclick="window._starRate(${i})"
 onmouseover="window._starHover(${i})"
 onmouseout="window._starOut()">★</span>`).join('')}
 </div>`;
 }
 window._starRate = (n) => { selected=n; if(onRate) onRate(n); render(); };
 window._starHover = (n) => { container.querySelectorAll('.star').forEach((s,i)=>s.classList.toggle('active',i<n)); };
 window._starOut = () => { container.querySelectorAll('.star').forEach((s,i)=>s.classList.toggle('active',i<selected)); };
 render();
 return { getRating: () => selected };
 }

 function renderBarChart(containerId, data) {
 const container = document.getElementById(containerId);
 if (!container) return;
 const max = Math.max(...data.map(d=>d.value), 1);
 container.innerHTML = `<div class="chart-bar-wrap">
 ${data.map(d=>`
 <div class="chart-bar-row">
 <div class="chart-bar-label">${d.label}</div>
 <div class="chart-bar-track">
 <div class="chart-bar-fill" style="width:${(d.value/max*100).toFixed(1)}%;background:${d.color||'var(--primary)'}"></div>
 </div>
 <div class="chart-bar-val">${d.value}</div>
 </div>`).join('')}
 </div>`;
 }

 document.addEventListener('click', (e) => {
 if (e.target.classList.contains('modal-overlay')) closeModal(e.target.id);
 if (!e.target.closest('#notif-panel') && !e.target.closest('.notif-btn')) {
 const panel = document.getElementById('notif-panel');
 if (panel) panel.classList.remove('show');
 }
 });

 return {
 toast, openModal, closeModal, closeAllModals, confirm,
 statusBadge, progressTracker, generateQRSVG, icon,
 formatDate, initials, renderNotifPanel, initUploadZone,
 renderCalendar, renderStarRating, renderBarChart
 };
})();
