function meuForEach(array, callback) {
    for (let i = 0; i < array.length; i++) {
        callback(array[i]);
    }
}

const numeros = [1, 2, 3, 4];

meuForEach(numeros, (numero) => {
    console.log(numero);
});