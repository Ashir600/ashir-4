// Mobile Menu
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
    navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
}
if (navClose) {
    navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));
}

// Load Site Settings
function loadSiteSettings() {
    const settings = JSON.parse(localStorage.getItem('settings')) || {name:'CodeCraft Academy', tagline:'Build Your Tech Career', email:'hello@codecraft.com', phone:'+92 300 1234567'};
    document.querySelectorAll('.logo').forEach(el => el.innerHTML = `${settings.name.split(' ')[0]} <span>${settings.name.split(' ')[1] || ''}</span>`);
    const footerText = document.querySelector('.footer p');
    if (footerText) footerText.innerHTML = `&copy; 2026 ${settings.name}. All rights reserved. | <a href="admin.html">Admin Portal</a>`;
}
document.addEventListener('DOMContentLoaded', loadSiteSettings);