// Export utilities untuk PDF dan CSV

// Include jsPDF dan autoTable library via CDN (add ke HTML)
// <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>

function exportTernakToPDF() {
    const data = app.getData();
    const ternak = data.ternak || [];
    
    if (ternak.length === 0) {
        alert('Tidak ada data ternak untuk di-export');
        return;
    }

    let htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Laporan Ternak</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #2E5090; text-align: center; margin-bottom: 20px; }
                h2 { color: #5B8FDE; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid #5B8FDE; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                th { background: #5B8FDE; color: white; padding: 10px; text-align: left; }
                td { padding: 8px; border-bottom: 1px solid #DDD; }
                tr:nth-child(even) { background: #F5F5F5; }
                .summary { background: #E8F4FF; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
                .summary p { margin: 5px 0; }
                .page-break { page-break-after: always; }
            </style>
        </head>
        <body>
            <h1>📋 LAPORAN DATA TERNAK</h1>
            <p style="text-align: center; color: #666;">Tanggal: ${new Date().toLocaleDateString('id-ID')}</p>
            
            <div class="summary">
                <h3 style="margin-top: 0; color: #2E5090;">📊 Ringkasan</h3>
                <p><strong>Total Ternak:</strong> ${ternak.length}</p>
                <p><strong>Ternak Sehat:</strong> ${ternak.filter(t => t.status === 'Sehat').length}</p>
                <p><strong>Ternak Sakit:</strong> ${ternak.filter(t => t.status === 'Sakit').length}</p>
                <p><strong>Ternak Pemulihan:</strong> ${ternak.filter(t => t.status === 'Pemulihan').length}</p>
            </div>

            <h2>📝 Data Lengkap Ternak</h2>
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama</th>
                        <th>Jenis</th>
                        <th>Ras</th>
                        <th>Usia</th>
                        <th>Bobot</th>
                        <th>Status</th>
                        <th>Lokasi</th>
                    </tr>
                </thead>
                <tbody>
                    ${ternak.map((t, i) => `
                        <tr>
                            <td>${i + 1}</td>
                            <td>${t.nama}</td>
                            <td>${t.jenis}</td>
                            <td>${t.ras || '-'}</td>
                            <td>${t.usia}</td>
                            <td>${t.bobot}</td>
                            <td>${t.status}</td>
                            <td>${t.lokasi}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <div class="page-break"></div>

            <h2>👶 Laporan Reproduksi</h2>
            ${(data.reproduksi || []).length > 0 ? `
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Ternak</th>
                        <th>Tanggal Kawin</th>
                        <th>Status</th>
                        <th>Hasil Kawin</th>
                        <th>Jumlah Anak</th>
                    </tr>
                </thead>
                <tbody>
                    ${(data.reproduksi || []).map((r, i) => {
                        const ternakName = ternak.find(t => t.id === r.ternakId)?.nama || 'Unknown';
                        return `
                            <tr>
                                <td>${i + 1}</td>
                                <td>${ternakName}</td>
                                <td>${formatDate(r.tanggalKawin)}</td>
                                <td>${r.statusReproduski}</td>
                                <td>${r.hasil_kawin}</td>
                                <td>${r.jumlahAnak}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
            ` : '<p style="color: #999;">Belum ada data reproduksi</p>'}

            <div class="page-break"></div>

            <h2>❤️ Laporan Kesehatan</h2>
            ${(data.kesehatan || []).length > 0 ? `
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Ternak</th>
                        <th>Tanggal</th>
                        <th>Jenis</th>
                        <th>Status</th>
                        <th>Dokter</th>
                    </tr>
                </thead>
                <tbody>
                    ${(data.kesehatan || []).map((k, i) => {
                        const ternakName = ternak.find(t => t.id === k.ternakId)?.nama || 'Unknown';
                        return `
                            <tr>
                                <td>${i + 1}</td>
                                <td>${ternakName}</td>
                                <td>${formatDate(k.tanggal)}</td>
                                <td>${k.jenis}</td>
                                <td>${k.status}</td>
                                <td>${k.dokter}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
            ` : '<p style="color: #999;">Belum ada data kesehatan</p>'}

            <div style="margin-top: 40px; text-align: center; color: #999; font-size: 12px;">
                <p>Laporan ini dibuat oleh sistem PFH - Platform Pembibitan Ternak</p>
                <p>Printed: ${new Date().toLocaleString('id-ID')}</p>
            </div>
        </body>
        </html>
    `;

    // Create blob and download
    const element = document.createElement('div');
    element.innerHTML = htmlContent;
    
    const opt = {
        margin: 10,
        filename: `Laporan-Ternak-${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'landscape', unit: 'mm', format: 'a4' }
    };

    // Gunakan html2pdf dari CDN
    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(element).save();
    } else {
        alert('Library PDF tidak tersedia. Silakan refresh halaman.');
    }
}

function exportKesehatanToPDF() {
    const data = app.getData();
    const kesehatan = data.kesehatan || [];
    const ternak = data.ternak || [];

    if (kesehatan.length === 0) {
        alert('Tidak ada data kesehatan untuk di-export');
        return;
    }

    let htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Laporan Kesehatan</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #2E5090; text-align: center; }
                h2 { color: #4CAF50; margin-top: 20px; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th { background: #4CAF50; color: white; padding: 10px; text-align: left; }
                td { padding: 8px; border-bottom: 1px solid #DDD; }
                tr:nth-child(even) { background: #F5F5F5; }
                .status-badge { padding: 5px 10px; border-radius: 5px; font-size: 12px; }
                .status-selesai { background: #D4EDDA; color: #155724; }
                .status-terjadwal { background: #D1ECF1; color: #0C5460; }
            </style>
        </head>
        <body>
            <h1>❤️ LAPORAN KESEHATAN TERNAK</h1>
            <p style="text-align: center; color: #666;">Tanggal: ${new Date().toLocaleDateString('id-ID')}</p>
            
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Ternak</th>
                        <th>Tanggal</th>
                        <th>Jenis Vaksin/Perawatan</th>
                        <th>Status</th>
                        <th>Dokter/Petugas</th>
                        <th>Catatan</th>
                    </tr>
                </thead>
                <tbody>
                    ${kesehatan.map((k, i) => {
                        const ternakName = ternak.find(t => t.id === k.ternakId)?.nama || 'Unknown';
                        return `
                            <tr>
                                <td>${i + 1}</td>
                                <td>${ternakName}</td>
                                <td>${formatDate(k.tanggal)}</td>
                                <td>${k.jenis}</td>
                                <td><span class="status-badge status-${k.status.toLowerCase()}">${k.status}</span></td>
                                <td>${k.dokter}</td>
                                <td>${k.catatan || '-'}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </body>
        </html>
    `;

    const element = document.createElement('div');
    element.innerHTML = htmlContent;
    
    const opt = {
        margin: 10,
        filename: `Laporan-Kesehatan-${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };

    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(element).save();
    } else {
        alert('Library PDF tidak tersedia. Silakan refresh halaman.');
    }
}

function exportReproduktoPDF() {
    const data = app.getData();
    const reproduksi = data.reproduksi || [];
    const ternak = data.ternak || [];

    if (reproduksi.length === 0) {
        alert('Tidak ada data reproduksi untuk di-export');
        return;
    }

    let htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Laporan Reproduksi</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #2E5090; text-align: center; }
                h2 { color: #D1ECF1; margin-top: 20px; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th { background: #5B8FDE; color: white; padding: 10px; text-align: left; }
                td { padding: 8px; border-bottom: 1px solid #DDD; }
                tr:nth-child(even) { background: #F5F5F5; }
            </style>
        </head>
        <body>
            <h1>👶 LAPORAN REPRODUKSI TERNAK</h1>
            <p style="text-align: center; color: #666;">Tanggal: ${new Date().toLocaleDateString('id-ID')}</p>
            
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Ternak</th>
                        <th>Tanggal Kawin</th>
                        <th>Status Reproduksi</th>
                        <th>Hasil Kawin</th>
                        <th>Jumlah Anak</th>
                        <th>Jenis Kelamin Anak</th>
                    </tr>
                </thead>
                <tbody>
                    ${reproduksi.map((r, i) => {
                        const ternakName = ternak.find(t => t.id === r.ternakId)?.nama || 'Unknown';
                        return `
                            <tr>
                                <td>${i + 1}</td>
                                <td>${ternakName}</td>
                                <td>${formatDate(r.tanggalKawin)}</td>
                                <td>${r.statusReproduski}</td>
                                <td>${r.hasil_kawin}</td>
                                <td>${r.jumlahAnak}</td>
                                <td>${r.jenisKelamin}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </body>
        </html>
    `;

    const element = document.createElement('div');
    element.innerHTML = htmlContent;
    
    const opt = {
        margin: 10,
        filename: `Laporan-Reproduksi-${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };

    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(element).save();
    } else {
        alert('Library PDF tidak tersedia. Silakan refresh halaman.');
    }
}

// CSV Export
function exportTernakToCSV() {
    const data = app.getData();
    const ternak = data.ternak || [];

    if (ternak.length === 0) {
        alert('Tidak ada data ternak untuk di-export');
        return;
    }

    let csv = 'No,Nama,Jenis,Ras,Usia,Bobot,Status,Lokasi,Tanggal Daftar\n';
    
    ternak.forEach((t, i) => {
        csv += `${i + 1},"${t.nama}","${t.jenis}","${t.ras || '-'}","${t.usia}","${t.bobot}","${t.status}","${t.lokasi}","${t.tanggalDaftar}"\n`;
    });

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `Ternak-${new Date().getTime()}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}
