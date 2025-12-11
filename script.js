
document.addEventListener('DOMContentLoaded', function() {
    console.log('FCAI SAR System Loaded');
    

    initMobileMenu();
    

    setActiveNavLink();
    

    initPageFeatures();
});


function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('show');
        });
        

        document.addEventListener('click', function(event) {
            if (!menuBtn.contains(event.target) && !navLinks.contains(event.target)) {
                navLinks.classList.remove('show');
            }
        });
    }
}


function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (currentPage === linkPage || 
            (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}


function initPageFeatures() {
    const currentPage = window.location.pathname.split('/').pop();
    

    if (currentPage === 'calendar.html') {
        initCalendar();}


    if (currentPage === 'history.html') {
        initHistory();}
    

    if (currentPage === 'register.html') {
        initRegister();}


    initForms();}

function initCalendar() {
    console.log('Initializing calendar...');
    
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    

    calendarGrid.innerHTML = '';
    

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        const header = document.createElement('div');
        header.className = 'day-header';
        header.textContent = day;
        calendarGrid.appendChild(header);
    });
    

    const today = new Date();
    const currentDay = today.getDate();
    
    for (let i = 1; i <= 31; i++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'day-cell';
        dayCell.textContent = i;
        

        if (i === currentDay) {
            dayCell.classList.add('today');}
        

            if ([5, 10, 15, 20, 25].includes(i)) {
            const eventDot = document.createElement('div');
            eventDot.className = 'event-dot';
            dayCell.appendChild(eventDot);
            
            dayCell.addEventListener('click', function() {
                showNotification(`📅 Event on October ${i}, 2023\nAI Workshop at 10:00 AM\nLocation: Main Hall`, 'info');
            });
        } else {
            dayCell.addEventListener('click', function() {
                showNotification(`Date: October ${i}, 2023\nNo events scheduled.`, 'info');
            });}
        
        calendarGrid.appendChild(dayCell);}
    
    console.log('Calendar initialized successfully');}


function initHistory() {
    console.log('Initializing history...');
    
    const eventsList = document.getElementById('eventsList');
    const eventMaterials = document.getElementById('eventMaterials');
    
    if (!eventsList || !eventMaterials) return;
    

    const events = [
        {
            id: 1,
            title: "AI Workshop",
            date: "Oct 15, 2023",
            materials: ["Presentation Slides", "Video Recording", "Code Files"]},
        {
            id: 2,
            title: "Sports Tournament",
            date: "Oct 20, 2023",
            materials: ["Schedule", "Photos", "Results"]},
        {
            id: 3,
            title: "Career Fair",
            date: "Oct 25, 2023",
            materials: ["Company List", "Brochures", "CV Tips"]}];
    

    eventsList.innerHTML = '';
    

    events.forEach((event, index) => {
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        eventItem.innerHTML = `
            <h4>${event.title}</h4>
            <p>${event.date}</p>`;
        
        eventItem.addEventListener('click', function() {

            document.querySelectorAll('.event-item').forEach(item => {
                item.classList.remove('active');});
            

            this.classList.add('active');
            

            displayMaterials(event, eventMaterials);});
        
        eventsList.appendChild(eventItem);
        

        if (index === 0) {
            eventItem.click();}});
    
    console.log('History initialized successfully');}

function displayMaterials(event, container) {
    let materialsHTML = `
        <h2>${event.title}</h2>
        <p>Date: ${event.date}</p>
        <div style="margin-top: 20px;">
            <h3>Available Materials:</h3>`;
    
    event.materials.forEach(material => {
        materialsHTML += `
            <div class="material-item">
                <i class="fas fa-file material-icon"></i>
                <div style="flex: 1;">
                    <h4>${material}</h4>
                    <p>PDF Document</p>
                </div>
                <button onclick="showNotification('Downloading: ${material}', 'success')" 
                        style="background: var(--primary); color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
                    Download
                </button>
            </div>`;});
    
    container.innerHTML = materialsHTML;}


function initRegister() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;
    

    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.querySelector('input[type="password"]');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });}}

function initForms() {

    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            

            if (validateForm(this)) {

                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                submitBtn.disabled = true;
                

                setTimeout(() => {

                    showNotification('Success! Your request has been processed.', 'success');
                    

                    this.reset();
                    

                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    

                    if (this.id === 'registerForm') {
                        setTimeout(() => {
                            window.location.href = 'index.html';
                        }, 2000);}
                }, 1500);}
        });
    });}


function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'red';
            isValid = false;
        } else {
            field.style.borderColor = '';}
    });
    

    if (form.id === 'registerForm') {
        const password = form.querySelector('#password');
        const confirmPassword = form.querySelector('#confirmPassword');
        
        if (password && confirmPassword && password.value !== confirmPassword.value) {
            showNotification('Passwords do not match!', 'error');
            password.style.borderColor = 'red';
            confirmPassword.style.borderColor = 'red';
            isValid = false;}}
    
    return isValid;}


function showNotification(message, type = 'success') {

    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();
    

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>`;
    

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success)' : 'var(--accent)'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        animation: slideIn 0.3s ease;`;
    
    document.body.appendChild(notification);
    

    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            .notification button {
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                margin-left: 10px;}`;
        document.head.appendChild(style);}
    

    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);}}, 5000);}

function elementExists(selector) {
    return document.querySelector(selector) !== null;}


function openDirections() {
    showNotification('Opening Google Maps with university location...', 'info');}

function openVirtualTour() {
    showNotification('Starting virtual campus tour...', 'info');}


































