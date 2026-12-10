

let somma = 0;
let contatore = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    } else {
        somma += i;
        contatore++;
    }
}
console.log(somma / contatore);
