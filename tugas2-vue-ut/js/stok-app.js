var app = new Vue({
    el: '#app',
    data: {
        stok: sharedData.stok,
        upbjjList: sharedData.upbjjList,
        kategoriList: sharedData.kategoriList,
        filter: {
            upbjj: '',
            kategori: '',
            kritis: false
        },
        sortKey: '',
        sortOrder: 1,
        newStok: {
            kode: '',
            judul: '',
            kategori: '',
            upbjj: '',
            lokasiRak: '',
            harga: 0,
            qty: 0,
            safety: 10,
            catatanHTML: ''
        },
        showEditModal: false,
        editingStok: null, 
    },
    computed: {
        availableKategori() {
            if (!this.filter.upbjj) return [];
            const stokDiDaerah = this.stok.filter(item => item.upbjj === this.filter.upbjj);
            return [...new Set(stokDiDaerah.map(item => item.kategori))];
        },
        filteredStok() {
            let data = [...this.stok];
            if (this.filter.upbjj) {
                data = data.filter(item => item.upbjj === this.filter.upbjj);
            }
            if (this.filter.kategori) {
                data = data.filter(item => item.kategori === this.filter.kategori);
            }
            if (this.filter.kritis) {
                data = data.filter(item => item.qty < item.safety || item.qty === 0);
            }
            if (this.sortKey) {
                data.sort((a, b) => {
                    let valA = a[this.sortKey];
                    let valB = b[this.sortKey];
                    if (valA < valB) return -1 * this.sortOrder;
                    if (valA > valB) return 1 * this.sortOrder;
                    return 0;
                });
            }
            return data;
        }
    },
    watch: {
        'filter.upbjj'() {
            this.filter.kategori = '';
        }
    },
    methods: {
        addStok() {
            for (let key in this.newStok) {
                if (this.newStok[key] === '' || (typeof this.newStok[key] === 'number' && this.newStok[key] < 0)) {
                    if (key !== 'catatanHTML') {
                       alert(`Field '${key}' harus diisi dengan benar.`);
                       return;
                   }
               }
            }
            this.stok.push({ ...this.newStok, catatanHTML: '<i>Data baru</i>' });
            this.newStok = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 10, catatanHTML: '' };
        },
        resetFilters() {
            this.filter.upbjj = '';
            this.filter.kategori = '';
            this.filter.kritis = false;
            this.sortKey = '';
            this.sortOrder = 1;
        },
        sortBy(key) {
            if (this.sortKey === key) {
                this.sortOrder *= -1;
            } else {
                this.sortKey = key;
                this.sortOrder = 1;
            }
        },
        openEditModal(item) {
            this.editingStok = { ...item }; 
            this.showEditModal = true;
        },
        closeEditModal() {
            this.showEditModal = false;
            this.editingStok = null;
        },
        saveChanges() {
            if (!this.editingStok) return;
            const index = this.stok.findIndex(item => item.kode === this.editingStok.kode);
            if (index !== -1) {
                this.stok.splice(index, 1, this.editingStok);
            }
            this.closeEditModal();
        }
    }
});