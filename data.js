// =============================================
// BARANGAY SYSTEM - DATA LAYER (db.js)
// =============================================

const DB = (() => {

 // ---- SEED DEFAULT DATA ----
 const DEFAULTS = {
 users: [
 {
 id: 'u001', username: 'admin', password: 'admin123',
 role: 'admin', status: 'active',
 fullName: 'Admin User', email: 'admin@brgy.gov.ph',
 address: 'Barangay Hall', purok: '', birthDate: '1980-01-01',
 contact: '09001234567', civilStatus: 'married', occupation: 'Administrator',
 createdAt: '2025-01-01', verified: true, initials: 'AU'
 },
 {
 id: 'u002', username: 'staff1', password: 'staff123',
 role: 'staff', status: 'active',
 fullName: 'Maria Santos', email: 'maria@brgy.gov.ph',
 address: 'Purok 2', purok: 'Purok 2', birthDate: '1990-05-15',
 contact: '09111234567', civilStatus: 'single', occupation: 'Barangay Staff',
 createdAt: '2025-01-05', verified: true, initials: 'MS'
 },
 {
 id: 'u003', username: 'juan', password: 'juan123',
 role: 'resident', status: 'active',
 fullName: 'Juan Dela Cruz', email: 'juan@email.com',
 address: '123 Rizal St', purok: 'Purok 1', birthDate: '1995-03-20',
 contact: '09221234567', civilStatus: 'single', occupation: 'Teacher',
 createdAt: '2025-02-10', verified: true, initials: 'JD'
 },
 {
 id: 'u004', username: 'ana', password: 'ana123',
 role: 'resident', status: 'pending',
 fullName: 'Ana Reyes', email: 'ana@email.com',
 address: '456 Bonifacio Ave', purok: 'Purok 3', birthDate: '1998-07-12',
 contact: '09331234567', civilStatus: 'single', occupation: 'Nurse',
 createdAt: '2025-06-01', verified: false, initials: 'AR'
 }
 ],
 requests: [
 {
 id: 'req001', trackingNum: 'BRGY-2026-0001', residentId: 'u003',
 residentName: 'Juan Dela Cruz', docType: 'Barangay Clearance',
 purpose: 'Employment', status: 'completed',
 submittedAt: '2026-01-10', updatedAt: '2026-01-13',
 notes: '', staffId: 'u002', staffName: 'Maria Santos',
 appointmentDate: '2026-01-14', queueNum: 5,
 files: ['valid_id.jpg'], qrCode: 'QR-001',
 estimatedCompletion: '2026-01-12', completedAt: '2026-01-13',
 rating: 5, feedback: 'Very fast service!', feedbackAt: '2026-01-14'
 },
 {
 id: 'req002', trackingNum: 'BRGY-2026-0002', residentId: 'u003',
 residentName: 'Juan Dela Cruz', docType: 'Certificate of Residency',
 purpose: 'Scholarship Application', status: 'approved',
 submittedAt: '2026-05-20', updatedAt: '2026-05-22',
 notes: '', staffId: 'u002', staffName: 'Maria Santos',
 appointmentDate: null, queueNum: null,
 files: ['valid_id.jpg', 'proof_residency.jpg'], qrCode: null,
 estimatedCompletion: '2026-05-23', completedAt: null,
 rating: null, feedback: null, feedbackAt: null
 },
 {
 id: 'req003', trackingNum: 'BRGY-2026-0003', residentId: 'u004',
 residentName: 'Ana Reyes', docType: 'Certificate of Indigency',
 purpose: 'Medical Assistance', status: 'review',
 submittedAt: '2026-06-01', updatedAt: '2026-06-01',
 notes: '', staffId: null, staffName: null,
 appointmentDate: null, queueNum: null,
 files: ['valid_id.jpg'], qrCode: null,
 estimatedCompletion: null, completedAt: null,
 rating: null, feedback: null, feedbackAt: null
 },
 {
 id: 'req004', trackingNum: 'BRGY-2026-0004', residentId: 'u003',
 residentName: 'Juan Dela Cruz', docType: 'Business Clearance',
 purpose: 'Business Permit', status: 'incomplete',
 submittedAt: '2026-06-03', updatedAt: '2026-06-04',
 notes: 'Please submit DTI registration certificate.',
 staffId: 'u002', staffName: 'Maria Santos',
 appointmentDate: null, queueNum: null,
 files: ['valid_id.jpg'], qrCode: null,
 estimatedCompletion: null, completedAt: null,
 rating: null, feedback: null, feedbackAt: null
 }
 ],
 appointments: [
 { date: '2026-06-15', slots: 50, taken: 12 },
 { date: '2026-06-16', slots: 50, taken: 5 },
 { date: '2026-06-17', slots: 50, taken: 50 },
 { date: '2026-06-18', slots: 50, taken: 30 },
 { date: '2026-06-20', slots: 50, taken: 48 },
 ],
 notifications: [
 { id: 'n001', userId: 'u003', type: 'approved', read: false, message: 'Your request BRGY-2026-0002 has been approved.', createdAt: '2026-05-22 09:14', requestId: 'req002' },
 { id: 'n002', userId: 'u003', type: 'incomplete', read: false, message: 'Request BRGY-2026-0004 needs additional requirements.', createdAt: '2026-06-04 14:30', requestId: 'req004' },
 { id: 'n003', userId: 'u002', type: 'new_request', read: false, message: 'New request submitted: BRGY-2026-0003 from Ana Reyes.', createdAt: '2026-06-01 10:05', requestId: 'req003' },
 ],
 activityLogs: [
 { id: 'log001', staffId: 'u002', staffName: 'Maria Santos', action: 'approved', requestId: 'req001', trackingNum: 'BRGY-2026-0001', timestamp: '2026-01-13 10:30' },
 { id: 'log002', staffId: 'u002', staffName: 'Maria Santos', action: 'status_updated', requestId: 'req002', trackingNum: 'BRGY-2026-0002', timestamp: '2026-05-22 09:14' },
 { id: 'log003', staffId: 'u002', staffName: 'Maria Santos', action: 'flagged_incomplete', requestId: 'req004', trackingNum: 'BRGY-2026-0004', timestamp: '2026-06-04 14:30' },
 ]
 };

 // ---- INIT ----
 function init() {
 if (!localStorage.getItem('brgy_initialized')) {
 localStorage.setItem('brgy_users', JSON.stringify(DEFAULTS.users));
 localStorage.setItem('brgy_requests', JSON.stringify(DEFAULTS.requests));
 localStorage.setItem('brgy_appointments', JSON.stringify(DEFAULTS.appointments));
 localStorage.setItem('brgy_notifications', JSON.stringify(DEFAULTS.notifications));
 localStorage.setItem('brgy_activityLogs', JSON.stringify(DEFAULTS.activityLogs));
 localStorage.setItem('brgy_requestCounter', '4');
 localStorage.setItem('brgy_initialized', '1');
 }
 }

 // ---- GETTERS ----
 function get(key) {
 try { return JSON.parse(localStorage.getItem('brgy_' + key)) || []; }
 catch { return []; }
 }
 function set(key, data) {
 localStorage.setItem('brgy_' + key, JSON.stringify(data));
 }

 // ---- USERS ----
 const Users = {
 all: () => get('users'),
 find: (id) => get('users').find(u => u.id === id),
 findByUsername: (username) => get('users').find(u => u.username === username),
 save: (user) => {
 const users = get('users');
 const idx = users.findIndex(u => u.id === user.id);
 if (idx >= 0) users[idx] = user; else users.push(user);
 set('users', users);
 },
 delete: (id) => { set('users', get('users').filter(u => u.id !== id)); },
 nextId: () => 'u' + Date.now(),
 byRole: (role) => get('users').filter(u => u.role === role),
 pendingVerification: () => get('users').filter(u => u.role === 'resident' && !u.verified),
 };

 // ---- REQUESTS ----
 const Requests = {
 all: () => get('requests'),
 find: (id) => get('requests').find(r => r.id === id),
 findByTracking: (num) => get('requests').find(r => r.trackingNum === num),
 byResident: (uid) => get('requests').filter(r => r.residentId === uid),
 byStatus: (status) => get('requests').filter(r => r.status === status),
 pending: () => get('requests').filter(r => !['completed','rejected'].includes(r.status)),
 nextTrackingNum: () => {
 const counter = parseInt(localStorage.getItem('brgy_requestCounter') || '0') + 1;
 localStorage.setItem('brgy_requestCounter', counter);
 return 'BRGY-' + new Date().getFullYear() + '-' + String(counter).padStart(4, '0');
 },
 nextId: () => 'req' + Date.now(),
 save: (req) => {
 const reqs = get('requests');
 const idx = reqs.findIndex(r => r.id === req.id);
 if (idx >= 0) reqs[idx] = req; else reqs.push(req);
 set('requests', reqs);
 },
 checkDuplicate: (residentId, docType) => {
 return get('requests').some(r =>
 r.residentId === residentId &&
 r.docType === docType &&
 !['completed', 'rejected'].includes(r.status)
 );
 },
 stats: () => {
 const all = get('requests');
 return {
 total: all.length,
 submitted: all.filter(r => r.status === 'submitted').length,
 review: all.filter(r => r.status === 'review').length,
 approved: all.filter(r => r.status === 'approved').length,
 processing: all.filter(r => r.status === 'processing').length,
 ready: all.filter(r => r.status === 'ready').length,
 completed: all.filter(r => r.status === 'completed').length,
 rejected: all.filter(r => r.status === 'rejected').length,
 incomplete: all.filter(r => r.status === 'incomplete').length,
 };
 }
 };

 // ---- APPOINTMENTS ----
 const Appointments = {
 all: () => get('appointments'),
 get: (date) => {
 const apts = get('appointments');
 return apts.find(a => a.date === date) || { date, slots: 50, taken: 0 };
 },
 getSlotInfo: (date) => {
 const apt = Appointments.get(date);
 return { available: apt.slots - apt.taken, total: apt.slots, taken: apt.taken, full: apt.taken >= apt.slots };
 },
 book: (date) => {
 const apts = get('appointments');
 const idx = apts.findIndex(a => a.date === date);
 if (idx >= 0) {
 apts[idx].taken++;
 set('appointments', apts);
 return apts[idx].taken;
 } else {
 apts.push({ date, slots: 50, taken: 1 });
 set('appointments', apts);
 return 1;
 }
 }
 };

 // ---- NOTIFICATIONS ----
 const Notifications = {
 all: () => get('notifications'),
 forUser: (uid) => get('notifications').filter(n => n.userId === uid).reverse(),
 unreadCount: (uid) => get('notifications').filter(n => n.userId === uid && !n.read).length,
 add: (notif) => {
 const notifs = get('notifications');
 notifs.push({ id: 'n' + Date.now(), createdAt: new Date().toLocaleString(), ...notif });
 set('notifications', notifs);
 },
 markRead: (id) => {
 const notifs = get('notifications');
 const n = notifs.find(n => n.id === id);
 if (n) { n.read = true; set('notifications', notifs); }
 },
 markAllRead: (uid) => {
 const notifs = get('notifications');
 notifs.filter(n => n.userId === uid).forEach(n => n.read = true);
 set('notifications', notifs);
 },
 nextId: () => 'n' + Date.now()
 };

 // ---- ACTIVITY LOGS ----
 const Logs = {
 all: () => get('activityLogs').reverse(),
 add: (log) => {
 const logs = get('activityLogs');
 logs.push({ id: 'log' + Date.now(), timestamp: new Date().toLocaleString(), ...log });
 set('activityLogs', logs);
 }
 };

 // ---- AUTH ----
 const Auth = {
 login: (username, password) => {
 const user = Users.findByUsername(username);
 if (!user) return { success: false, error: 'User not found.' };
 if (user.password !== password) return { success: false, error: 'Incorrect password.' };
 if (user.status === 'pending' || !user.verified) return { success: false, error: 'Account pending verification. Please wait for staff approval.' };
 if (user.status === 'inactive') return { success: false, error: 'Account is deactivated. Contact the barangay.' };
 sessionStorage.setItem('brgy_session', JSON.stringify({ id: user.id, role: user.role }));
 return { success: true, user };
 },
 logout: () => { sessionStorage.removeItem('brgy_session'); },
 current: () => {
 const s = sessionStorage.getItem('brgy_session');
 if (!s) return null;
 const sess = JSON.parse(s);
 return Users.find(sess.id);
 },
 register: (data) => {
 if (Users.findByUsername(data.username)) return { success: false, error: 'Username already taken.' };
 const user = {
 id: Users.nextId(),
 ...data,
 role: 'resident',
 status: 'pending',
 verified: false,
 createdAt: new Date().toLocaleDateString(),
 initials: (data.fullName || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
 };
 Users.save(user);
 return { success: true, user };
 }
 };

 // ---- DOC TYPES CONFIG ----
 const DocTypes = [
 { id: 'clearance', name: 'Barangay Clearance', icon: 'BC', processingDays: 2,
 requirements: ['Valid Government ID', 'Accomplished Request Form', 'Cedula (Community Tax Certificate)'],
 purposes: ['Employment', 'Bank/Loan Application', 'Legal Purposes', 'School/Scholarship', 'Travel', 'Others']
 },
 { id: 'residency', name: 'Certificate of Residency', icon: 'CR', processingDays: 1,
 requirements: ['Valid Government ID', 'Proof of Residency (Utility Bill)', 'Accomplished Request Form'],
 purposes: ['Scholarship Application', 'School Enrollment', 'Government Transactions', 'Legal Purposes', 'Others']
 },
 { id: 'indigency', name: 'Certificate of Indigency', icon: 'CI', processingDays: 2,
 requirements: ['Valid Government ID', 'Barangay Clearance', 'Proof of Income (or lack thereof)'],
 purposes: ['Medical Assistance', 'Legal Aid', 'Government Assistance', 'Scholarship', 'Others']
 },
 { id: 'business', name: 'Business Clearance', icon: 'BUS', processingDays: 5,
 requirements: ['Valid Government ID', 'DTI/SEC Registration', 'Mayor\'s Permit Application', 'Lease Contract (if renting)', 'Fire Safety Certificate'],
 purposes: ['Business Permit Renewal', 'New Business Registration', 'Bank Application', 'Others']
 },
 { id: 'other', name: 'Other Documents', icon: 'OTH', processingDays: 3,
 requirements: ['Valid Government ID', 'Accomplished Request Form', 'Supporting Documents (as needed)'],
 purposes: ['Legal Purposes', 'Government Transactions', 'Personal Records', 'Others']
 },
 ];

 const StatusFlow = ['submitted', 'review', 'approved', 'processing', 'ready', 'completed'];
 const StatusLabels = {
 submitted: 'Submitted', review: 'Under Review', incomplete: 'Requirements Incomplete',
 approved: 'Approved', processing: 'Processing', ready: 'Ready for Pickup',
 completed: 'Completed', rejected: 'Rejected'
 };

 init();

 return { Users, Requests, Appointments, Notifications, Logs, Auth, DocTypes, StatusFlow, StatusLabels };

})();
