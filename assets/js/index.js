const botaoProcessar = document.getElementById("processar");
botaoProcessar.addEventListener("click", processarPedido);

function processarPedido() {
    const campoNome=document.getElementById("campo-nome");
    let nome =campoNome.value;

    if (nome.toLowerCase() ==="chata") {
        alert("Parabens vc acertou"+"\nConsidere isso como seu presente de aniversario")
        
    }else{
        alert("HAHAHAHAHAH"+"\nTENTE NOVAMENTE🤣")
    }
}