export const users = [
    {
        username:"2310010212",
        password:"mahasiswa",
        role:"mahasiswa",
        nama:"Noor Shahla Qeysha",
        nim:"2310010212",
        prodi:"Teknik Informatika"
    },

    {
        username:"dosen01",
        password:"dosen",
        role:"dosen",
        nama:"Dr. Muhammad Bayu",
        nidn:"123456"
    },

    {
        username:"admin",
        password:"admin",
        role:"admin",
        nama:"Administrator UNISKA"
    }
];


export const mataKuliah=[
{
 kode:"IF101",
 nama:"Pemrograman Web",
 sks:3
},
{
 kode:"IF102",
 nama:"Basis Data",
 sks:3
},
{
 kode:"IF103",
 nama:"Manajemen Perangkat Lunak",
 sks:3
}
];


export const nilai=[
{
 mataKuliah:"Pemrograman Web",
 tugas:90,
 uts:85,
 uas:88,
 akhir:87
},
{
 mataKuliah:"Basis Data",
 tugas:88,
 uts:90,
 uas:86,
 akhir:88
}

];

export const mahasiswa = [

{
nim:"2310010212",
nama:"Noor Shahla Qeysha",
kelas:"TI-6A",
prodi:"Teknik Informatika",
semester:6
},

{
nim:"2310010438",
nama:"Muhammad Asyrul",
kelas:"TI-6A",
prodi:"Teknik Informatika",
semester:6
},

{
nim:"2310010488",
nama:"Muhammad Bayu",
kelas:"TI-6B",
prodi:"Teknik Informatika",
semester:6
}

];
export const dataDosen=[

{
nidn:"11001",
nama:"Dr. Muhammad Bayu",
prodi:"Teknik Informatika"
},

{
nidn:"11002",
nama:"Dr. Ahmad",
prodi:"Sistem Informasi"
}

];



export const pembayaran=[

{
nim:"2310010212",
nama:"Noor Shahla",
semester:"6",
status:"Lunas"
},

{
nim:"2310010438",
nama:"Muhammad Asyrul",
semester:"6",
status:"Belum Lunas"
}

];

export const pembayaranUKT=[

{
nim:"2310010212",
semester:"6",
tagihan:2500000,
status:"Lunas"
},

{
nim:"2310010438",
semester:"6",
tagihan:2500000,
status:"Belum Lunas"
}

];


export const evaluasi=[

{
dosen:"Dr. Muhammad Bayu",
matkul:"Pemrograman Web",
nilai:0
},

{
dosen:"Dr. Ahmad",
matkul:"Basis Data",
nilai:0
}

];