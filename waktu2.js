const prompt = require ("prompt-sync")({sigint : true})
let diulangi = true;

do{
    let waktu = Number(prompt('Masukkan hari:'))
    let tahun = parseInt(hari / 365)
    let sh = hari / 365
    let bulan = parseInt (sh / 30)
    let hari = sh / 30

    console.log('${waktu}')
    jawaban = prompt ('Diulangi (y/n)?')
    diulangi = jawaban == 'y' || diulangi == 'Y' ? true : false;
}while (diulangi = true)