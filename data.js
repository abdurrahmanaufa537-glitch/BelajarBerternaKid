// Data Management dengan localStorage

class TernakApp {
    constructor() {
        this.initializeData();
    }

    initializeData() {
        if (!localStorage.getItem('ternak_data')) {
            const initialData = {
                ternak: [
                    { 
                        id: 1, 
                        nama: 'Sapi Jersey #1', 
                        jenis: 'Sapi Perah', 
                        ras: 'Jersey',
                        jenis_kelamin: 'Betina',
                        usia: '3 Tahun', 
                        bobot: '450 kg', 
                        lokasi: 'Kandang A', 
                        status: 'Sehat', 
                        tanggalDaftar: '2024-01-15',
                        id_induk: null,
                        id_pejantan: null,
                        status_reproduksi: 'Siap Kawin',
                        foto_url: 'images/sapi1.jpg'
                    },
                    { 
                        id: 2, 
                        nama: 'Kambing Ettawa #2', 
                        jenis: 'Kambing Perah', 
                        ras: 'Etawah',
                        jenis_kelamin: 'Betina',
                        usia: '2 Tahun', 
                        bobot: '65 kg', 
                        lokasi: 'Kandang B', 
                        status: 'Sehat', 
                        tanggalDaftar: '2024-02-20',
                        id_induk: null,
                        id_pejantan: null,
                        status_reproduksi: 'Hamil',
                        foto_url: 'images/kambing2.jpg'
                    },
                    { 
                        id: 3, 
                        nama: 'Domba Wool #1', 
                        jenis: 'Domba Wol', 
                        ras: 'Merino',
                        jenis_kelamin: 'Betina',
                        usia: '1.5 Tahun', 
                        bobot: '45 kg', 
                        lokasi: 'Kandang C', 
                        status: 'Sehat', 
                        tanggalDaftar: '2024-03-10',
                        id_induk: null,
                        id_pejantan: null,
                        status_reproduksi: 'Menyusui',
                        foto_url: 'images/domba1.jpg'
                    }
                ],
                kesehatan: [
                    { id: 1, ternakId: 1, tanggal: '2024-05-20', jenis: 'Vaksin FMD', status: 'Selesai', dokter: 'Dr. Andi', catatan: 'Vaksin rutin' },
                    { id: 2, ternakId: 2, tanggal: '2024-05-18', jenis: 'Vaksin PMK', status: 'Selesai', dokter: 'Dr. Budi', catatan: 'Booster' },
                    { id: 3, ternakId: 1, tanggal: '2024-06-10', jenis: 'Pemeriksaan Rutin', status: 'Terjadwal', dokter: 'Dr. Andi', catatan: '' }
                ],
                pakan: [
                    { id: 1, nama: 'Rumput Segar', jenis: 'Rumput', stok: 500, satuan: 'kg', harga: 500, tanggalUpdate: '2024-05-20' },
                    { id: 2, nama: 'Konsentrat Pabrik', jenis: 'Konsentrat', stok: 200, satuan: 'kg', harga: 8000, tanggalUpdate: '2024-05-19' },
                    { id: 3, nama: 'Jerami Padi', jenis: 'Jerami', stok: 1000, satuan: 'kg', harga: 200, tanggalUpdate: '2024-05-15' }
                ],
                bibit: [
                    { id: 1, nama: 'Sapi Holstein Premium', jenis: 'Sapi Perah', harga: 15000000, kualitas: 'Premium', produktivitas: '25 L/hari', status: 'Tersedia' },
                    { id: 2, nama: 'Kambing Etawah Unggul', jenis: 'Kambing Perah', harga: 3500000, kualitas: 'Unggul', produktivitas: '3 L/hari', status: 'Tersedia' }
                ],
                reproduksi: this.generateMockReproduktion(),
                riwayat_bobot: this.generateMockRiwayatBobot(),
                reminder: []
            };
            localStorage.setItem('ternak_data', JSON.stringify(initialData));
            // Generate auto reminders setelah data tersimpan
            this.generateAutoReminders();
        }
    }

    generateMockReproduktion() {
        return [
            // Reproduksi untuk Ternak 1 (Sapi Jersey)
            { 
                id: 1, 
                ternakId: 1, 
                tanggalKawin: '2024-04-15', 
                statusReproduski: 'Siap Kawin', 
                hasil_kawin: 'Berhasil', 
                tanggalLahir: null, 
                jumlahAnak: 0, 
                jenisKelamin: 'Betina' 
            },
            { 
                id: 2, 
                ternakId: 1, 
                tanggalKawin: '2024-05-20', 
                statusReproduski: 'Hamil', 
                hasil_kawin: 'Proses', 
                tanggalLahir: '2024-12-28', // Estimasi 280 hari dari tanggal kawin
                jumlahAnak: 1, 
                jenisKelamin: 'Betina' 
            },
            // Reproduksi untuk Ternak 2 (Kambing Ettawa)
            { 
                id: 3, 
                ternakId: 2, 
                tanggalKawin: '2024-03-10', 
                statusReproduski: 'Hamil', 
                hasil_kawin: 'Berhasil', 
                tanggalLahir: '2024-08-07', 
                jumlahAnak: 2, 
                jenisKelamin: 'Betina' 
            },
            { 
                id: 4, 
                ternakId: 2, 
                tanggalKawin: '2024-05-15', 
                statusReproduski: 'Menyusui', 
                hasil_kawin: 'Berhasil', 
                tanggalLahir: '2024-09-01', 
                jumlahAnak: 1, 
                jenisKelamin: 'Betina' 
            },
            // Reproduksi untuk Ternak 3 (Domba Wool)
            { 
                id: 5, 
                ternakId: 3, 
                tanggalKawin: '2024-02-28', 
                statusReproduski: 'Menyusui', 
                hasil_kawin: 'Berhasil', 
                tanggalLahir: '2024-06-15', 
                jumlahAnak: 3, 
                jenisKelamin: 'Betina' 
            },
            { 
                id: 6, 
                ternakId: 3, 
                tanggalKawin: '2024-05-10', 
                statusReproduski: 'Siap Kawin', 
                hasil_kawin: 'Dalam Observasi', 
                tanggalLahir: null, 
                jumlahAnak: 0, 
                jenisKelamin: 'Betina' 
            }
        ];
    }

    generateMockRiwayatBobot() {
        const riwayat = [];
        let id = 1;
        
        // Generate 10+ entries per ternak spanning 6 months (180 hari)
        for (let ternakId = 1; ternakId <= 3; ternakId++) {
            const startDate = new Date('2024-01-01');
            const beratAwal = ternakId === 1 ? 400 : (ternakId === 2 ? 60 : 40);
            
            for (let i = 0; i < 13; i++) {
                const tanggal = new Date(startDate.getTime() + (i * 14 * 24 * 60 * 60 * 1000)); // Every 2 weeks
                const beratVariasi = Math.random() * 20 - 10; // ±10 kg variance
                const beratAktuil = beratAwal + (i * 2) + beratVariasi;
                
                riwayat.push({
                    id: id++,
                    ternakId: ternakId,
                    tanggal: tanggal.toISOString().split('T')[0],
                    bobot_kg: Math.round(beratAktuil * 10) / 10
                });
            }
        }
        
        return riwayat;
    }

    getData() {
        return JSON.parse(localStorage.getItem('ternak_data')) || {};
    }

    saveTernak(ternak) {
        const data = this.getData();
        const newId = Math.max(...(data.ternak || []).map(t => t.id || 0), 0) + 1;
        ternak.id = newId;
        ternak.tanggalDaftar = new Date().toISOString().split('T')[0];
        data.ternak = [...(data.ternak || []), ternak];
        localStorage.setItem('ternak_data', JSON.stringify(data));
        return ternak;
    }

    updateTernak(id, ternak) {
        const data = this.getData();
        data.ternak = data.ternak.map(t => t.id === id ? { ...t, ...ternak } : t);
        localStorage.setItem('ternak_data', JSON.stringify(data));
    }

    deleteTernak(id) {
        const data = this.getData();
        data.ternak = data.ternak.filter(t => t.id !== id);
        localStorage.setItem('ternak_data', JSON.stringify(data));
    }

    getTernakById(id) {
        const data = this.getData();
        return data.ternak.find(t => t.id === parseInt(id));
    }

    getTernakCount() {
        const data = this.getData();
        return (data.ternak || []).length;
    }

    getKesehatanByTernak(ternakId) {
        const data = this.getData();
        return (data.kesehatan || []).filter(k => k.ternakId === parseInt(ternakId));
    }

    addKesehatan(kesehatan) {
        const data = this.getData();
        const newId = Math.max(...(data.kesehatan || []).map(k => k.id || 0), 0) + 1;
        kesehatan.id = newId;
        // Gunakan tanggal dari form, jika tidak ada gunakan hari ini
        if (!kesehatan.tanggal) {
            kesehatan.tanggal = new Date().toISOString().split('T')[0];
        }
        data.kesehatan = [...(data.kesehatan || []), kesehatan];
        localStorage.setItem('ternak_data', JSON.stringify(data));
        return kesehatan;
    }

    getPakanStats() {
        const data = this.getData();
        const pakan = data.pakan || [];
        return {
            totalStok: pakan.reduce((sum, p) => sum + p.stok, 0),
            jumlahJenis: pakan.length,
            nilaiTotal: pakan.reduce((sum, p) => sum + (p.stok * p.harga), 0)
        };
    }

    addPakan(pakan) {
        const data = this.getData();
        const newId = Math.max(...(data.pakan || []).map(p => p.id || 0), 0) + 1;
        pakan.id = newId;
        pakan.tanggalUpdate = new Date().toISOString().split('T')[0];
        data.pakan = [...(data.pakan || []), pakan];
        localStorage.setItem('ternak_data', JSON.stringify(data));
        return pakan;
    }

    updatePakan(id, pakan) {
        const data = this.getData();
        pakan.tanggalUpdate = new Date().toISOString().split('T')[0];
        data.pakan = data.pakan.map(p => p.id === id ? { ...p, ...pakan } : p);
        localStorage.setItem('ternak_data', JSON.stringify(data));
    }

    deletePakan(id) {
        const data = this.getData();
        data.pakan = data.pakan.filter(p => p.id !== id);
        localStorage.setItem('ternak_data', JSON.stringify(data));
    }

    // ===== REPRODUKSI METHODS =====

    addReproduktion(ternakId, reproduksiData) {
        const data = this.getData();
        
        // Initialize reproduksi array if not exists
        if (!data.reproduksi) {
            data.reproduksi = [];
        }
        
        const newId = Math.max(...(data.reproduksi || []).map(r => r.id || 0), 0) + 1;
        const newReproduktion = {
            id: newId,
            ternakId: parseInt(ternakId),
            tanggalKawin: reproduksiData.tanggalKawin || new Date().toISOString().split('T')[0],
            statusReproduski: reproduksiData.statusReproduski || 'Siap Kawin',
            hasil_kawin: reproduksiData.hasil_kawin || '',
            tanggalLahir: reproduksiData.tanggalLahir || null,
            jumlahAnak: reproduksiData.jumlahAnak || 0,
            jenisKelamin: reproduksiData.jenisKelamin || 'Betina'
        };
        
        data.reproduksi.push(newReproduktion);
        
        // Update status reproduksi ternak
        const ternak = data.ternak.find(t => t.id === parseInt(ternakId));
        if (ternak) {
            ternak.status_reproduksi = reproduksiData.statusReproduski || 'Siap Kawin';
        }
        
        localStorage.setItem('ternak_data', JSON.stringify(data));
        this.generateAutoReminders();
        return newReproduktion;
    }

    updateReproduktion(id, reproduksiData) {
        const data = this.getData();
        const reproduksi = data.reproduksi.find(r => r.id === parseInt(id));
        
        if (reproduksi) {
            const updated = { ...reproduksi, ...reproduksiData };
            data.reproduksi = data.reproduksi.map(r => r.id === parseInt(id) ? updated : r);
            
            // Update ternak status if status_reproduksi changed
            if (reproduksiData.statusReproduski) {
                const ternak = data.ternak.find(t => t.id === reproduksi.ternakId);
                if (ternak) {
                    ternak.status_reproduksi = reproduksiData.statusReproduski;
                }
            }
            
            localStorage.setItem('ternak_data', JSON.stringify(data));
            this.generateAutoReminders();
        }
    }

    getReproduktionByTernak(ternakId) {
        const data = this.getData();
        return (data.reproduksi || []).filter(r => r.ternakId === parseInt(ternakId));
    }

    getTernakByReproduktionStatus(status) {
        const data = this.getData();
        return (data.ternak || []).filter(t => t.status_reproduksi === status);
    }

    // ===== RIWAYAT BOBOT METHODS =====

    addRiwayatBobot(ternakId, bobot_kg, tanggal = null) {
        const data = this.getData();
        
        if (!data.riwayat_bobot) {
            data.riwayat_bobot = [];
        }
        
        const newId = Math.max(...(data.riwayat_bobot || []).map(r => r.id || 0), 0) + 1;
        const newRiwayat = {
            id: newId,
            ternakId: parseInt(ternakId),
            tanggal: tanggal || new Date().toISOString().split('T')[0],
            bobot_kg: parseFloat(bobot_kg)
        };
        
        data.riwayat_bobot.push(newRiwayat);
        
        // Update ternak bobot field
        const ternak = data.ternak.find(t => t.id === parseInt(ternakId));
        if (ternak) {
            ternak.bobot = bobot_kg + ' kg';
        }
        
        localStorage.setItem('ternak_data', JSON.stringify(data));
        return newRiwayat;
    }

    getRiwayatBobot(ternakId) {
        const data = this.getData();
        const riwayat = (data.riwayat_bobot || [])
            .filter(r => r.ternakId === parseInt(ternakId))
            .sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
        return riwayat;
    }

    getBobot10WeeksTrend(ternakId) {
        const riwayat = this.getRiwayatBobot(ternakId);
        if (riwayat.length < 2) return null;
        
        const latest = riwayat[riwayat.length - 1];
        const tenWeeksAgo = new Date();
        tenWeeksAgo.setDate(tenWeeksAgo.getDate() - 70);
        
        const oldest = riwayat.find(r => new Date(r.tanggal) >= tenWeeksAgo);
        
        if (!oldest) return riwayat[0].bobot_kg - latest.bobot_kg;
        
        return latest.bobot_kg - oldest.bobot_kg;
    }

    // ===== REMINDER METHODS =====

    getReminders() {
        const data = this.getData();
        return (data.reminder || []).sort((a, b) => new Date(a.tanggal_target) - new Date(b.tanggal_target));
    }

    getRemindersByTernak(ternakId) {
        const data = this.getData();
        return (data.reminder || [])
            .filter(r => r.ternakId === parseInt(ternakId))
            .sort((a, b) => new Date(a.tanggal_target) - new Date(b.tanggal_target));
    }

    addReminder(reminderData) {
        const data = this.getData();
        
        if (!data.reminder) {
            data.reminder = [];
        }
        
        const newId = Math.max(...(data.reminder || []).map(r => r.id || 0), 0) + 1;
        const newReminder = {
            id: newId,
            tipe: reminderData.tipe,
            ternakId: parseInt(reminderData.ternakId),
            deskripsi: reminderData.deskripsi,
            tanggal_target: reminderData.tanggal_target,
            status: reminderData.status || 'Aktif'
        };
        
        data.reminder.push(newReminder);
        localStorage.setItem('ternak_data', JSON.stringify(data));
        return newReminder;
    }

    updateReminder(id, reminderData) {
        const data = this.getData();
        data.reminder = data.reminder.map(r => r.id === parseInt(id) ? { ...r, ...reminderData } : r);
        localStorage.setItem('ternak_data', JSON.stringify(data));
    }

    deleteReminder(id) {
        const data = this.getData();
        data.reminder = data.reminder.filter(r => r.id !== parseInt(id));
        localStorage.setItem('ternak_data', JSON.stringify(data));
    }

    generateAutoReminders() {
        const data = this.getData();
        
        // Clear existing auto-generated reminders
        data.reminder = (data.reminder || []).filter(r => r.tipe !== 'auto-vaksin' && r.tipe !== 'auto-melahirkan');
        
        // Generate vaccine reminders (every 6 months from last vaccine)
        const kesehatan = data.kesehatan || [];
        data.ternak.forEach(ternak => {
            const lastVaccine = kesehatan
                .filter(k => k.ternakId === ternak.id && k.jenis.includes('Vaksin'))
                .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))[0];
            
            if (lastVaccine) {
                const nextVaccineDate = calculateNextVaccineDate(lastVaccine.tanggal, 180);
                const reminder = {
                    id: Math.max(...(data.reminder || []).map(r => r.id || 0), 0) + 1,
                    tipe: 'auto-vaksin',
                    ternakId: ternak.id,
                    deskripsi: `Vaksin berkala untuk ${ternak.nama} (sebelumnya: ${lastVaccine.jenis})`,
                    tanggal_target: nextVaccineDate,
                    status: 'Aktif'
                };
                data.reminder.push(reminder);
            }
        });

        // Generate birth reminders dari reproduksi yang hamil
        const reproduksi = data.reproduksi || [];
        reproduksi.forEach(rep => {
            if (rep.statusReproduski === 'Hamil' && rep.tanggalLahir) {
                const ternak = data.ternak.find(t => t.id === rep.ternakId);
                if (ternak) {
                    const reminder = {
                        id: Math.max(...(data.reminder || []).map(r => r.id || 0), 0) + 1,
                        tipe: 'auto-melahirkan',
                        ternakId: rep.ternakId,
                        deskripsi: `Prediksi kelahiran untuk ${ternak.nama}`,
                        tanggal_target: rep.tanggalLahir,
                        status: 'Aktif'
                    };
                    data.reminder.push(reminder);
                }
            }
        });

        localStorage.setItem('ternak_data', JSON.stringify(data));
    }

    getAlertingReminders() {
        const reminders = this.getReminders();
        return reminders.filter(r => {
            if (r.status !== 'Aktif') return false;
            const daysUntil = Math.floor((new Date(r.tanggal_target) - new Date()) / (1000 * 60 * 60 * 24));
            return daysUntil >= -1 && daysUntil <= 7; // Within 7 days or overdue
        });
    }
}

const app = new TernakApp();

// Helper functions
function formatCurrency(value) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
}

// ===== NEW HELPER FUNCTIONS =====

/**
 * Calculate next vaccine date based on last vaccine date and interval (days)
 * @param {string} lastVaccineDate - ISO format date string (YYYY-MM-DD)
 * @param {number} intervalDays - Interval in days (default: 180 for 6 months)
 * @returns {string} Next vaccine date in ISO format
 */
function calculateNextVaccineDate(lastVaccineDate, intervalDays = 180) {
    const lastDate = new Date(lastVaccineDate);
    const nextDate = new Date(lastDate.getTime() + (intervalDays * 24 * 60 * 60 * 1000));
    return nextDate.toISOString().split('T')[0];
}

/**
 * Calculate days until predicted birth (gestation period = 280 days)
 * @param {string} pregnantDate - Date when animal became pregnant (YYYY-MM-DD)
 * @returns {number} Days remaining until birth (negative if overdue)
 */
function daysUntilBirth(pregnantDate) {
    const GESTATION_PERIOD = 280; // days
    const pregnantDateObj = new Date(pregnantDate);
    const expectedBirthDate = new Date(pregnantDateObj.getTime() + (GESTATION_PERIOD * 24 * 60 * 60 * 1000));
    const today = new Date();
    const daysRemaining = Math.floor((expectedBirthDate - today) / (1000 * 60 * 60 * 24));
    return daysRemaining;
}

/**
 * Predict birth date from pregnant date (gestation 280 days)
 * @param {string} pregnantDate - Date when animal became pregnant (YYYY-MM-DD)
 * @returns {string} Predicted birth date in ISO format
 */
function predictBirthDate(pregnantDate) {
    const GESTATION_PERIOD = 280; // days
    const pregnantDateObj = new Date(pregnantDate);
    const birthDate = new Date(pregnantDateObj.getTime() + (GESTATION_PERIOD * 24 * 60 * 60 * 1000));
    return birthDate.toISOString().split('T')[0];
}

/**
 * Check if a reminder needs alert (within 7 days or overdue)
 * @param {object} reminder - Reminder object
 * @returns {boolean} True if reminder needs alert
 */
function isAlertingReminder(reminder) {
    if (reminder.status !== 'Aktif') return false;
    const daysUntil = Math.floor((new Date(reminder.tanggal_target) - new Date()) / (1000 * 60 * 60 * 24));
    return daysUntil >= -1 && daysUntil <= 7; // Within 7 days or overdue
}

/**
 * Get human-readable reminder status with urgency
 * @param {object} reminder - Reminder object
 * @returns {object} Object with daysUntil, urgency level, and status text
 */
function getReminderUrgency(reminder) {
    const daysUntil = Math.floor((new Date(reminder.tanggal_target) - new Date()) / (1000 * 60 * 60 * 24));
    let urgency = 'normal';
    let statusText = '';

    if (daysUntil < 0) {
        urgency = 'overdue';
        statusText = `Overdue ${Math.abs(daysUntil)} hari`;
    } else if (daysUntil === 0) {
        urgency = 'critical';
        statusText = 'Hari ini!';
    } else if (daysUntil <= 3) {
        urgency = 'urgent';
        statusText = `${daysUntil} hari lagi`;
    } else if (daysUntil <= 7) {
        urgency = 'warning';
        statusText = `${daysUntil} hari lagi`;
    } else {
        statusText = `${daysUntil} hari lagi`;
    }

    return { daysUntil, urgency, statusText };
}
