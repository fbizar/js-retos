//Entrada
//entero ≥ 0, múltiplo de 1.000
const monto = 235_000;

let restante = monto;
let totalPiezas = 0;

// Denominación 100.000
const b100 = Math.floor(restante / 100_000);
restante %= 100_000;
totalPiezas += b100;

// Denominación 50.000
const b50 = Math.floor(restante / 50_000);
restante %= 50_000;
totalPiezas += b50;

// Denominación 20.000
const b20 = Math.floor(restante / 20_000);
restante %= 20_000;
totalPiezas += b20;

// Denominación 10.000
const b10 = Math.floor(restante / 10_000);
restante %= 10_000;
totalPiezas += b10;

// Denominación 5.000
const b5 = Math.floor(restante / 5_000);
restante %= 5_000;
totalPiezas += b5;

// Denominación 2.000
const b2 = Math.floor(restante / 2_000);
restante %= 2_000;
totalPiezas += b2;

// Denominación 1.000
const b1 = Math.floor(restante / 1_000);
restante %= 1_000;
totalPiezas += b1;

// Unidades de cada denominación y total de piezas entregadas
console.log(`100.000 x${b100}`);
console.log(`50.000 x${b50}`);
console.log(`20.000 x${b20}`);
console.log(`10.000 x${b10}`); 
console.log(`5.000 x${b5}`);
console.log(`2.000 x${b2}`);
console.log(`1.000 x${b1}`);
console.log(`Total piezas: ${totalPiezas}`);