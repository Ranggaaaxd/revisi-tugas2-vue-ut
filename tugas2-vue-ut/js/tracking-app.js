var app = new Vue({
    el: '#app',
    data: {
        stok: sharedData.stok,
        pengirimanList: sharedData.pengirimanList,
        paket: sharedData.paket,
        tracking: sharedData.tracking,
        newDO: {
            nim: '',
            nama: '',
            ekspedisi: '',
            selectedPaketKode: '',
            tanggalKirim: ''
        },
        showDetailsModal: false,
        selectedTrackingDetails: null
    },
    computed: {
        newDoNumber() {
            const year = new Date().getFullYear();
            const sequence = Object.keys(this.tracking).length + 1;
            const formattedSequence = String(sequence).padStart(3, '0');
            return `DO${year}-${formattedSequence}`;
        },
        selectedPaketDetails() {
            if (!this.newDO.selectedPaketKode) return null;
            return this.paket.find(p => p.kode === this.newDO.selectedPaketKode);
        },
        totalHarga() {
            if (this.selectedPaketDetails) {
                return `Rp ${this.selectedPaketDetails.harga.toLocaleString('id-ID')}`;
            }
            return 'Rp 0';
        }
    },
    methods: {
        addDO() {
            if (!this.newDO.nim || !this.newDO.nama || !this.newDO.selectedPaketKode || !this.newDO.ekspedisi) {
                alert('Harap lengkapi semua field yang wajib diisi.');
                return;
            }
            const doToAdd = {
                nim: this.newDO.nim,
                nama: this.newDO.nama,
                status: "Baru Dibuat",
                ekspedisi: this.newDO.ekspedisi,
                tanggalKirim: this.newDO.tanggalKirim,
                paket: this.newDO.selectedPaketKode,
                total: this.selectedPaketDetails.harga,
                perjalanan: [
                    { waktu: new Date().toLocaleString('id-ID'), keterangan: "Delivery Order berhasil dibuat."}
                ]
            };
            this.$set(this.tracking, this.newDoNumber, doToAdd);
            alert(`Delivery Order dengan nomor ${this.newDoNumber} berhasil ditambahkan!`);
            this.resetForm();
        },
        getJudulMataKuliah(kodeMK) {
            const mataKuliah = this.stok.find(item => item.kode === kodeMK);
            return mataKuliah ? `${kodeMK} - ${mataKuliah.judul}` : kodeMK;
        },
        resetForm() {
            this.newDO = {
                nim: '',
                nama: '',
                ekspedisi: '',
                selectedPaketKode: '',
                tanggalKirim: new Date().toISOString().slice(0,10)
            };
        },
        showTrackingDetails(doNumber, doData) {
            this.selectedTrackingDetails = { ...doData, doNumber: doNumber };
            this.showDetailsModal = true;
        },
        closeDetailsModal() {
            this.showDetailsModal = false;
        }
    },
    mounted() {
        this.newDO.tanggalKirim = new Date().toISOString().slice(0,10);
    }
});