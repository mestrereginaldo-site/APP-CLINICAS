// Credit Simulator Logic
function updateSimulator() {
    const value = parseFloat(document.getElementById('sim-value').value) || 0;
    const installments = parseInt(document.getElementById('sim-installments').value) || 12;
    const monthlyRate = 0.0199; // 1.99% a.m.

    // Price table calculation (Prestação = P * [i(1+i)^n] / [(1+i)^n - 1])
    const factor = (monthlyRate * Math.pow(1 + monthlyRate, installments)) / 
                   (Math.pow(1 + monthlyRate, installments) - 1);
    const installment = value * factor;
    const totalPaid = installment * installments;
    const clinicFee = value * 0.015; // 1.5% clinic fee

    document.getElementById('sim-installment').textContent = 
        'R$ ' + installment.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('sim-total').textContent = 
        'R$ ' + value.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    document.getElementById('sim-fee').textContent = 
        'R$ ' + clinicFee.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
}

// Initialize simulator on load
document.addEventListener('DOMContentLoaded', function() {
    updateSimulator();

    // Animate stats on load
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(10px)';
        setTimeout(() => {
            stat.style.transition = 'all 0.6s ease';
            stat.style.opacity = '1';
            stat.style.transform = 'translateY(0)';
        }, 200);
    });

    // Chart bar animation
    const bars = document.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        const finalHeight = bar.style.height;
        bar.style.height = '0%';
        setTimeout(() => {
            bar.style.transition = 'height 0.8s ease';
            bar.style.height = finalHeight;
        }, 300 + (index * 100));
    });
});
