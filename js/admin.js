// Default credentials - Pehli baar ke liye
const DEFAULT_ADMIN = { username: 'admin', password: 'admin123' };

// Auth Check
function checkAuth() {
    if (sessionStorage.getItem('adminLoggedIn')!== 'true') {
        document.getElementById('login-box').style.display = 'block';
        document.getElementById('admin-dashboard').style.display = 'none';
    } else {
        document.getElementById('login-box').style.display = 'none';
        document.getElementById('admin-dashboard').style.display = 'block';
        initDashboard();
    }
}

function login() {
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();

    // Current credentials nikalo localStorage se
    const savedCreds = JSON.parse(localStorage.getItem('adminCreds')) || DEFAULT_ADMIN;

    if (user === savedCreds.username && pass === savedCreds.password) {
        sessionStorage.setItem('adminLoggedIn', 'true'); // sessionStorage = tab band karte hi logout
        checkAuth();
    } else {
        alert('Wrong username or password!');
    }
}

function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    location.reload();
}

// Tab System
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });
});

function initDashboard() {
    loadStats();
    loadCourses();
    loadPosts();
    loadMessages();
    loadSettings();
    loadAdminSettings(); // Naya function
}

// Data Functions
function getData(key) { return JSON.parse(localStorage.getItem(key)) || []; }
function saveData(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

// Stats
function loadStats() {
    document.getElementById('stat-courses').textContent = getData('courses').filter(c => c.visible).length;
    document.getElementById('stat-posts').textContent = getData('blogPosts').filter(p => p.visible).length;
    document.getElementById('stat-messages').textContent = getData('messages').length;
}

// Courses CRUD - Same as before
function loadCourses() {
    const courses = getData('courses');
    document.getElementById('courses-table').innerHTML = courses.map(c => `
        <tr>
            <td>${c.title}</td>
            <td>${c.price}</td>
            <td><span class="badge ${c.visible? 'badge-visible' : 'badge-hidden'}">${c.visible? 'Visible' : 'Hidden'}</span></td>
            <td class="action-btns">
                <button class="btn btn-sm btn-success" onclick="toggleCourse(${c.id})">${c.visible? 'Hide' : 'Show'}</button>
                <button class="btn btn-sm btn-secondary" onclick="editCourse(${c.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteCourse(${c.id})">Delete</button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="4">No programs yet</td></tr>';
}

function openCourseModal(id = null) {
    document.getElementById('course-form').reset();
    document.getElementById('course-id').value = '';
    document.getElementById('course-modal-title').textContent = 'Add Program';
    if (id) {
        const course = getData('courses').find(c => c.id === id);
        document.getElementById('course-id').value = course.id;
        document.getElementById('course-title').value = course.title;
        document.getElementById('course-desc').value = course.desc;
        document.getElementById('course-price').value = course.price;
        document.getElementById('course-img').value = course.img;
        document.getElementById('course-modal-title').textContent = 'Edit Program';
    }
    document.getElementById('course-modal').classList.add('active');
}

document.getElementById('course-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('course-id').value;
    const courses = getData('courses');
    const data = {
        id: id? parseInt(id) : Date.now(),
        title: document.getElementById('course-title').value,
        desc: document.getElementById('course-desc').value,
        price: document.getElementById('course-price').value,
        img: document.getElementById('course-img').value,
        visible: true
    };
    if (id) {
        const index = courses.findIndex(c => c.id == id);
        courses[index] = data;
    } else {
        courses.push(data);
    }
    saveData('courses', courses);
    closeModal('course-modal');
    loadCourses();
    loadStats();
});

function editCourse(id) { openCourseModal(id); }
function deleteCourse(id) {
    if (confirm('Delete this program?')) {
        saveData('courses', getData('courses').filter(c => c.id!== id));
        loadCourses();
        loadStats();
    }
}
function toggleCourse(id) {
    const courses = getData('courses');
    const course = courses.find(c => c.id === id);
    course.visible =!course.visible;
    saveData('courses', courses);
    loadCourses();
    loadStats();
}

// Posts CRUD - Same as before
function loadPosts() {
    const posts = getData('blogPosts');
    document.getElementById('posts-table').innerHTML = posts.map(p => `
        <tr>
            <td>${p.title}</td>
            <td>${p.date}</td>
            <td><span class="badge ${p.visible? 'badge-visible' : 'badge-hidden'}">${p.visible? 'Visible' : 'Hidden'}</span></td>
            <td class="action-btns">
                <button class="btn btn-sm btn-success" onclick="togglePost(${p.id})">${p.visible? 'Hide' : 'Show'}</button>
                <button class="btn btn-sm btn-secondary" onclick="editPost(${p.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deletePost(${p.id})">Delete</button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="4">No posts yet</td></tr>';
}

function openPostModal(id = null) {
    document.getElementById('post-form').reset();
    document.getElementById('post-id').value = '';
    document.getElementById('post-modal-title').textContent = 'Add Post';
    if (id) {
        const post = getData('blogPosts').find(p => p.id === id);
        document.getElementById('post-id').value = post.id;
        document.getElementById('post-title').value = post.title;
        document.getElementById('post-content').value = post.content;
        document.getElementById('post-modal-title').textContent = 'Edit Post';
    }
    document.getElementById('post-modal').classList.add('active');
}

document.getElementById('post-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('post-id').value;
    const posts = getData('blogPosts');
    const data = {
        id: id? parseInt(id) : Date.now(),
        title: document.getElementById('post-title').value,
        content: document.getElementById('post-content').value,
        date: new Date().toLocaleDateString(),
        visible: true
    };
    if (id) {
        const index = posts.findIndex(p => p.id == id);
        posts[index] = data;
    } else {
        posts.unshift(data);
    }
    saveData('blogPosts', posts);
    closeModal('post-modal');
    loadPosts();
    loadStats();
});

function editPost(id) { openPostModal(id); }
function deletePost(id) {
    if (confirm('Delete this post?')) {
        saveData('blogPosts', getData('blogPosts').filter(p => p.id!== id));
        loadPosts();
        loadStats();
    }
}
function togglePost(id) {
    const posts = getData('blogPosts');
    const post = posts.find(p => p.id === id);
    post.visible =!post.visible;
    saveData('blogPosts', posts);
    loadPosts();
    loadStats();
}

// Messages
function loadMessages() {
    const messages = getData('messages');
    document.getElementById('messages-table').innerHTML = messages.map(m => `
        <tr>
            <td>${m.name}</td>
            <td>${m.email}</td>
            <td>${m.subject}</td>
            <td>${m.date}</td>
            <td><button class="btn btn-sm btn-danger" onclick="deleteMessage(${m.id})">Delete</button></td>
        </tr>
    `).join('') || '<tr><td colspan="5">No messages yet</td></tr>';
}

function deleteMessage(id) {
    if (confirm('Delete this message?')) {
        saveData('messages', getData('messages').filter(m => m.id!== id));
        loadMessages();
        loadStats();
    }
}

// Site Settings
function loadSettings() {
    const settings = getData('settings')[0] || {name:'CodeCraft Academy', tagline:'Build Your Tech Career', email:'hello@codecraft.com', phone:'+92 300 1234567'};
    document.getElementById('site-name').value = settings.name;
    document.getElementById('site-tagline').value = settings.tagline;
    document.getElementById('site-email').value = settings.email;
    document.getElementById('site-phone').value = settings.phone;
}

document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const settings = {
        name: document.getElementById('site-name').value,
        tagline: document.getElementById('site-tagline').value,
        email: document.getElementById('site-email').value,
        phone: document.getElementById('site-phone').value
    };
    saveData('settings', [settings]);
    alert('Settings saved! Refresh other pages to see changes.');
});

// NEW: Admin Password Change
function loadAdminSettings() {
    const creds = JSON.parse(localStorage.getItem('adminCreds')) || DEFAULT_ADMIN;
    document.getElementById('admin-username').value = creds.username;
}

document.getElementById('admin-creds-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const currentPass = document.getElementById('current-password').value;
    const newUser = document.getElementById('admin-username').value.trim();
    const newPass = document.getElementById('new-password').value;
    const confirmPass = document.getElementById('confirm-password').value;

    const savedCreds = JSON.parse(localStorage.getItem('adminCreds')) || DEFAULT_ADMIN;

    if (currentPass!== savedCreds.password) {
        alert('Current password is wrong!');
        return;
    }
    if (newPass!== confirmPass) {
        alert('New passwords do not match!');
        return;
    }
    if (newPass.length < 4) {
        alert('Password must be at least 4 characters');
        return;
    }

    saveData('adminCreds', { username: newUser, password: newPass });
    alert('Admin credentials updated! Use new login next time.');
    e.target.reset();
    loadAdminSettings();
});

// Modal
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

// Init default data
if (!localStorage.getItem('courses')) {
    saveData('courses', [
        {id:1, title:'Full Stack Web Development', desc:'HTML, CSS, JavaScript, React, Node.js. Build 5 full-stack projects.', price:'Rs. 25,000', img:'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=500', visible:true},
        {id:2, title:'Python for Beginners', desc:'From zero to automation. Python, APIs, Data Analysis basics.', price:'Rs. 15,000', img:'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500', visible:true}
    ]);
}