function criarFicha(nome) {
    return function() {
        console.log("Aluno: " + nome);
    };
}

const fichaJose = criarFicha("José");

fichaJose();