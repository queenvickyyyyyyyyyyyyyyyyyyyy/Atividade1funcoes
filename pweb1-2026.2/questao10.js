// for (let i = 0; i < 5; i++) { 
//     setTimeout(function () { 
//         console.log(i); 
//     }, 1000); 
// }

function criarCallback(numero) {
    return function () {
        console.log(numero);
    };
}

for (var i = 0; i < 5; i++) {
    setTimeout(criarCallback(i), 1000);
}