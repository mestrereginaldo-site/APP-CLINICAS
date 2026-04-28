// Mobile Menu Toggle
function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}

// FAQ Accordion
function toggleFaq(element) {
    const isActive = element.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    if (!isActive) {
        element.classList.add('active');
    }
}

// ROI Calculator
function updateCalc() {
    const patients = parseInt(document.getElementById('patients').value);
    const ticket = parseInt(document.getElementById('ticket').value);
    const dropoff = parseInt(document.getElementById('dropoff').value);

    document.getElementById('patients-val').textContent = patients;
    document.getElementById('ticket-val').textContent = 'R$ ' + ticket.toLocaleString('pt-BR');
    document.getElementById('dropoff-val').textContent = dropoff + '%';

    const totalRevenue = patients * ticket;
    const lostRevenue = totalRevenue * (dropoff / 100);
    const recoveredRevenue = lostRevenue * 0.7; // 70% recovery rate
    const investment = 197;
    const roi = ((recoveredRevenue - investment) / investment * 100).toFixed(0);

    document.getElementById('lost-revenue').textContent = 'R$ ' + lostRevenue.toLocaleString('pt-BR');
    document.getElementById('recovered-revenue').textContent = 'R$ ' + recoveredRevenue.toLocaleString('pt-BR');
    document.getElementById('roi-value').textContent = roi + '%';
}

// Initialize calculator on load
document.addEventListener('DOMContentLoaded', function() {
    updateCalc();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
});
