// Chart utilities untuk visualisasi data

let chartInstances = {};

function destroyChart(chartId) {
    if (chartInstances[chartId]) {
        chartInstances[chartId].destroy();
        delete chartInstances[chartId];
    }
}

// Chart 1: Populasi per Jenis Ternak (Bar Chart)
function createPopulationChart(containerId, ternak_array) {
    destroyChart('populationChart');
    
    const ctx = document.getElementById(containerId);
    if (!ctx) return;
    
    const jenisCounts = {};
    (ternak_array || []).forEach(t => {
        jenisCounts[t.jenis] = (jenisCounts[t.jenis] || 0) + 1;
    });
    
    chartInstances['populationChart'] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(jenisCounts),
            datasets: [{
                label: 'Jumlah Ternak',
                data: Object.values(jenisCounts),
                backgroundColor: [
                    '#5B8FDE',
                    '#87CEEB',
                    '#4CAF50',
                    '#FF9E64',
                    '#E74C3C'
                ],
                borderColor: '#2E5090',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// Chart 2: Status Kesehatan Ternak (Pie Chart)
function createHealthChart(containerId, ternak_array) {
    destroyChart('healthChart');
    
    const ctx = document.getElementById(containerId);
    if (!ctx) return;
    
    const sehat = (ternak_array || []).filter(t => t.status === 'Sehat').length;
    const sakit = (ternak_array || []).filter(t => t.status === 'Sakit').length;
    const pemulihan = (ternak_array || []).filter(t => t.status === 'Pemulihan').length;
    
    chartInstances['healthChart'] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Sehat', 'Sakit', 'Pemulihan'],
            datasets: [{
                data: [sehat, sakit, pemulihan],
                backgroundColor: ['#4CAF50', '#E74C3C', '#FF9E64'],
                borderColor: '#FFF',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

// Chart 3: Grafik Bobot Ternak (Line Chart)
function createBobtChart(containerId, riwayatBobot) {
    destroyChart('bobtChart');
    
    const ctx = document.getElementById(containerId);
    if (!ctx) return;
    
    if (!riwayatBobot || riwayatBobot.length === 0) {
        ctx.parentElement.innerHTML = '<p style="text-align:center; color:#999; padding:20px;">Belum ada data bobot</p>';
        return;
    }
    
    // Sort by date
    const sorted = [...riwayatBobot].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
    const labels = sorted.map(r => formatDate(r.tanggal));
    const data = sorted.map(r => parseInt(r.bobot_kg));
    
    chartInstances['bobtChart'] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Bobot (kg)',
                data: data,
                borderColor: '#5B8FDE',
                backgroundColor: 'rgba(91, 143, 222, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#2E5090',
                pointBorderColor: '#FFF',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// Chart 4: Trend Populasi (Line Chart 6 bulan)
function createTrendChart(containerId, ternak_array, riwayatBobot) {
    destroyChart('trendChart');
    
    const ctx = document.getElementById(containerId);
    if (!ctx) return;
    
    // Generate 6 months trend
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const now = new Date();
    const monthlyData = [];
    
    for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        monthlyData.push(date);
    }
    
    // Simulate growth trend
    const populationTrend = [
        (ternak_array || []).length - 3,
        (ternak_array || []).length - 2,
        (ternak_array || []).length - 1,
        (ternak_array || []).length,
        (ternak_array || []).length + 1,
        (ternak_array || []).length + 1
    ];
    
    chartInstances['trendChart'] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: 'Populasi Ternak',
                data: populationTrend,
                borderColor: '#87CEEB',
                backgroundColor: 'rgba(135, 206, 235, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#5B8FDE',
                pointBorderColor: '#FFF',
                pointBorderWidth: 2,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: true }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// Helper functions
function groupTernakByJenis(ternak_array) {
    const grouped = {};
    (ternak_array || []).forEach(t => {
        grouped[t.jenis] = (grouped[t.jenis] || 0) + 1;
    });
    return grouped;
}

function groupTernakByStatus(ternak_array) {
    return {
        sehat: (ternak_array || []).filter(t => t.status === 'Sehat').length,
        sakit: (ternak_array || []).filter(t => t.status === 'Sakit').length,
        pemulihan: (ternak_array || []).filter(t => t.status === 'Pemulihan').length
    };
}
