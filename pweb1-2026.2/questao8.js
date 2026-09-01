function criarContador() { 
    let contagem = 0; 
    return function contador() { 
        contagem++; 
        return contagem; 
    }; 
}

const contadorA = criarContador(); 
console.log(contadorA()); // ? 
console.log(contadorA()); // ? 

const contadorB = criarContador(); 
console.log(contadorB()); // ? 