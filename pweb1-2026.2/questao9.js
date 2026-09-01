function criarContaBancaria(saldoInicial) {
    let saldo = saldoInicial;
    return {
        depositar(valor) {
            saldo += valor;
        },

        sacar(valor) {
            if (valor <= saldo) {
                saldo -= valor;
            } else {
                console.log("Saldo insuficiente!");
            }
        },

        consultarSaldo() {
            return saldo;
        }
    };
}

const minhaConta = criarContaBancaria(50);
console.log(minhaConta.consultarSaldo()); 

minhaConta.depositar(500);
console.log(minhaConta.consultarSaldo()); 

minhaConta.sacar(300);
console.log(minhaConta.consultarSaldo());