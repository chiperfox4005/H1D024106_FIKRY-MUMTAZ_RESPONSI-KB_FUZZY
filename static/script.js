let index = 0;
let skor = 0;

const data = [
    {
        tanya: "Berapa jam Anda tidur?",
        opsi: [
            {text: "< 3 jam", nilai: 2},
            {text: "3 - 5 jam", nilai: 4},
            {text: "6 - 8 jam", nilai: 8},
            {text: "> 8 jam", nilai: 7}
        ]
    },
    {
        tanya: "Seberapa cepat Anda tertidur?",
        opsi: [
            {text: "Susah tidur", nilai: 2},
            {text: "Lumayan lama", nilai: 5},
            {text: "Cepat", nilai: 9}
        ]
    },
    {
        tanya: "Sering terbangun di malam hari?",
        opsi: [
            {text: "Sering", nilai: 3},
            {text: "Kadang", nilai: 6},
            {text: "Jarang", nilai: 9}
        ]
    },
    {
        tanya: "Bangun tidur terasa segar?",
        opsi: [
            {text: "Tidak", nilai: 3},
            {text: "Lumayan", nilai: 6},
            {text: "Ya", nilai: 9}
        ]
    },
    {
        tanya: "Apakah sering begadang?",
        opsi: [
            {text: "Sering", nilai: 2},
            {text: "Kadang", nilai: 5},
            {text: "Jarang", nilai: 9}
        ]
    },
    {
        tanya: "Main HP sebelum tidur?",
        opsi: [
            {text: "Selalu", nilai: 2},
            {text: "Kadang", nilai: 5},
            {text: "Tidak", nilai: 9}
        ]
    },
    {
        tanya: "Lingkungan tidur nyaman?",
        opsi: [
            {text: "Tidak", nilai: 3},
            {text: "Lumayan", nilai: 6},
            {text: "Sangat nyaman", nilai: 9}
        ]
    },
    {
        tanya: "Minum kopi malam hari?",
        opsi: [
            {text: "Sering", nilai: 2},
            {text: "Kadang", nilai: 5},
            {text: "Tidak", nilai: 9}
        ]
    },
    {
        tanya: "Jadwal tidur teratur?",
        opsi: [
            {text: "Tidak", nilai: 3},
            {text: "Kadang", nilai: 6},
            {text: "Teratur", nilai: 9}
        ]
    },
    {
        tanya: "Sering mengantuk di siang hari?",
        opsi: [
            {text: "Sering", nilai: 3},
            {text: "Kadang", nilai: 6},
            {text: "Jarang", nilai: 9}
        ]
    }
];

function tampil(){
    if(index >= data.length){
        hasil();
        return;
    }

    let q = data[index];
    let html = `<p>${q.tanya}</p>`;

    q.opsi.forEach(o => {
        html += `<button onclick="jawab(${o.nilai})">${o.text}</button>`;
    });

    document.getElementById("pertanyaan").innerHTML = html;
    document.getElementById("progress").innerHTML =
        `Pertanyaan ${index+1} dari ${data.length}`;
}

function jawab(nilai){
    skor += nilai;
    index++;
    tampil();
}

function hasil(){
    let rata = skor / data.length;
    let teks = "";
    let warna = "";

    if(rata >= 7){
        teks = "Kualitas tidur kamu baik 👍";
        teks += "<br><small>Pertahankan pola tidur kamu</small>";
        warna = "#16a34a";
    } 
    else if(rata >= 4){
        teks = "Kualitas tidur cukup";
        teks += "<br><small>Coba perbaiki kebiasaan tidur</small>";
        warna = "#f59e0b";
    } 
    else {
        teks = "Kualitas tidur kurang";
        teks += "<br><small>Disarankan tidur lebih teratur</small>";
        warna = "#dc2626";
    }

    teks += "<br><br><small>Sistem menggunakan pendekatan logika fuzzy sederhana.</small>";

    document.getElementById("pertanyaan").style.display = "none";
    document.getElementById("progress").style.display = "none";
    document.getElementById("result").style.display = "block";

    let output = document.getElementById("output");
    output.innerHTML = teks;
    output.style.color = warna;
}

tampil();