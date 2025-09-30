const prompt = require ("prompt-sync")({sigint : true})

let x = Number(prompt('inputan angka 1'));
let y = Number(prompt('inputan angka 2'));

// cara 1 dg menambahkan variabel baru
//let z = y
//y = x
//x = z
//console.log(`${x} ,${y} `)

//x = x + y
//y = x - y
//x = x - y

x = x ^ y  
y = x ^ y
x = x ^ y 
