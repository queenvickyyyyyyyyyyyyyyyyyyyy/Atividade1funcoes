//callback

function enviarComprovante(callback){
    console.log("Aguardando pagamento...");
    setTimeout(() => {
        callback()
    }, 3000)
};

function pagamentoEfetuado(){
    console.log("Pagamento efetuado vom sucesso! Aqui está o seu comprovante:");
};

enviarComprovante(pagamentoEfetuado);

