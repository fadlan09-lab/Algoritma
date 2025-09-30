const prompt = require ("prompt-sync")({sigint : true})
let diulang = true;
do{
    let waktu = parseInt(prompt('Masukkan waktu (dalam detik): '));
    let jam = Math.floor(waktu / 3600)
    let sisaSetelahJam = waktu % 3600
    let menit = parseInt(sisaSetelahJam / 60)
     let detik = menit % 60
    
    console.log(`${jam} jam, ${menit} menit, ${detik} detik`);
    jawab = prompt ('Diulangi (y/n)?')
    diulang = jawab == 'y' || diulang == 'Y' ? true : false;
}while (diulang == true)
    //? = if
    //? = else
