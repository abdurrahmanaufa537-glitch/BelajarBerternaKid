let currentSlideIndex = 1;

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    if (sidebar) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.href.endsWith(currentPage)) {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.bottom-nav a').forEach(link => {
        link.classList.remove('active-nav');
        if (link.href.endsWith(currentPage)) {
            link.classList.add('active-nav');
        }
    });
}

function currentSlide(n) {
    showSlide(currentSlideIndex = n);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.dot');
    
    if (n > slides.length) {
        currentSlideIndex = 1;
    }
    if (n < 1) {
        currentSlideIndex = slides.length;
    }
    
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    if (slides[currentSlideIndex - 1]) {
        slides[currentSlideIndex - 1].classList.add('active');
    }
    if (dots[currentSlideIndex - 1]) {
        dots[currentSlideIndex - 1].classList.add('active');
    }
}

// Auto slide setiap 5 detik
function autoSlide() {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
}

let slideInterval = setInterval(autoSlide, 5000);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSlide(currentSlideIndex);
    setActiveNav();
    
    // Menu item click handlers
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.href) {
                e.preventDefault();
                window.location.href = this.href;
            }
        });
    });
    
    // CTA Button handlers
    const ctaButtons = document.querySelectorAll('.cta-button-large, .cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('CTA Button clicked');
        });
    });
});

// Close sidebar saat klik overlay
document.addEventListener('click', function(e) {
    const sidebar = document.querySelector('.sidebar');
    const toggle = document.querySelector('.menu-toggle');
    
    if (sidebar && sidebar.classList.contains('active') && 
        !sidebar.contains(e.target) && !toggle.contains(e.target)) {
        toggleSidebar();
    }
});

// Update greeting based on time
function updateGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.querySelector('.greeting');
    
    if (greetingEl) {
        if (hour < 12) {
            greetingEl.textContent = 'Selamat Pagi';
        } else if (hour < 17) {
            greetingEl.textContent = 'Selamat Siang';
        } else if (hour < 19) {
            greetingEl.textContent = 'Selamat Sore';
        } else {
            greetingEl.textContent = 'Selamat Malam';
        }
    }
}

// Load Dashboard on Homepage
function loadDashboard() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (currentPage !== 'index.html') return;
    
    const data = app.getData();
    const ternak = data.ternak || [];
    
    // Update stats
    document.getElementById('totalTernakStat').textContent = ternak.length;
    
    const sehat = ternak.filter(t => t.status === 'Sehat').length;
    document.getElementById('ternakSehatStat').textContent = sehat;
    
    const alert = ternak.filter(t => t.status === 'Sakit' || t.status === 'Pemulihan').length;
    document.getElementById('ternakAlertStat').textContent = alert;
    
    // Load reminders
    loadReminders();
    
    // Load activity feed
    loadActivityFeed();
    
    // Create charts
    setTimeout(() => {
        createPopulationChart('populationChart', ternak);
        createHealthChart('healthChart', ternak);
        createTrendChart('trendChart', ternak, data.riwayat_bobot || []);
    }, 100);
}

// Load reminders
function loadReminders() {
    const reminderContainer = document.getElementById('reminderContainer');
    if (!reminderContainer) return;
    
    const data = app.getData();
    const reminders = data.reminder || [];
    const ternak = data.ternak || [];
    const kesehatan = data.kesehatan || [];
    
    reminderContainer.innerHTML = '';
    
    if (reminders.length === 0) {
        reminderContainer.innerHTML = '<p style="color: #999; text-align: center; padding: 15px;">Tidak ada reminder saat ini</p>';
        return;
    }
    
    reminders.slice(0, 5).forEach(reminder => {
        let icon = '📋';
        let bgColor = '#E3F2FD';
        
        if (reminder.tipe === 'vaksin') {
            icon = '💉';
            bgColor = '#FFF3CD';
        } else if (reminder.tipe === 'melahirkan') {
            icon = '👶';
            bgColor = '#D1ECF1';
        } else if (reminder.tipe === 'pakan') {
            icon = '🥕';
            bgColor = '#FFE5E5';
        }
        
        const ternakName = ternak.find(t => t.id === reminder.ternakId)?.nama || 'Ternak Unknown';
        
        const html = `
            <div style="background: ${bgColor}; padding: 12px; border-radius: 8px; border-left: 4px solid #5B8FDE;">
                <p style="margin: 0; font-size: 13px; font-weight: 600; color: #2E5090;">
                    ${icon} ${reminder.deskripsi}
                </p>
                <p style="margin: 5px 0 0 0; font-size: 12px; color: #666;">
                    ${ternakName} • ${formatDate(reminder.tanggal_target)}
                </p>
            </div>
        `;
        reminderContainer.innerHTML += html;
    });
}

// Load activity feed
function loadActivityFeed() {
    const activityFeed = document.getElementById('activityFeed');
    if (!activityFeed) return;
    
    const data = app.getData();
    const ternak = data.ternak || [];
    const kesehatan = data.kesehatan || [];
    const reproduksi = data.reproduksi || [];
    
    const activities = [];
    
    // Add recent ternak entries
    ternak.slice(-3).forEach(t => {
        activities.push({
            type: 'Ternak Baru',
            desc: `${t.nama} ditambahkan`,
            date: t.tanggalDaftar,
            icon: '🐄',
            color: '#5B8FDE'
        });
    });
    
    // Add recent kesehatan
    kesehatan.slice(-2).forEach(k => {
        const ternakName = ternak.find(t => t.id === k.ternakId)?.nama || 'Ternak';
        activities.push({
            type: k.jenis,
            desc: `${ternakName} - ${k.status}`,
            date: k.tanggal,
            icon: '💊',
            color: '#4CAF50'
        });
    });
    
    // Sort by date descending
    activities.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    activityFeed.innerHTML = '';
    
    if (activities.length === 0) {
        activityFeed.innerHTML = '<p style="color: #999; text-align: center; padding: 15px;">Belum ada aktivitas</p>';
        return;
    }
    
    activities.slice(0, 5).forEach(activity => {
        const html = `
            <div style="background: white; padding: 12px; border-radius: 8px; border-left: 4px solid ${activity.color}; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <p style="margin: 0; font-size: 13px; font-weight: 600;">
                    ${activity.icon} ${activity.type}
                </p>
                <p style="margin: 5px 0 0 0; font-size: 12px; color: #666;">
                    ${activity.desc}
                </p>
                <p style="margin: 5px 0 0 0; font-size: 11px; color: #999;">
                    ${formatDate(activity.date)}
                </p>
            </div>
        `;
        activityFeed.innerHTML += html;
    });
}

updateGreeting();

// Load dashboard if on homepage
setTimeout(() => {
    loadDashboard();
}, 200);

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
