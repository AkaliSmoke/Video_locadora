// Adicione o parâmetro 'event' aqui dentro dos parênteses
function fnValidacao(event){
    // IMPEDE O REGISTRO CASO HOUVER ERROS
    if (event) event.preventDefault();

    const campoTituloFilme = document.getElementById("tituloFilme")
    const campoTituloOriginal = document.getElementById("tituloOriginal");
    const campoAnoProducao = document.getElementById("anoProducao")
    const campoDataLancamento = document.getElementById("dataLancamento")
    const campoDuracaoMinutos = document.getElementById("duracaoMinutos")
    const campoGeneroPrincipal = document.getElementById("generoPrincipal")
    const campoSubGenero = document.getElementById("subgenero")

    // CORRIGIDO: Trocado console.log por alert para o usuário ver na tela
    if(campoTituloFilme.value.trim() == ""){
        return alert('Preencha o campo Titulo Filme');
    }

    if(campoTituloFilme.value.length <= 1){
        return alert ("Quantidade de caracteres minima é de 1");
    }

    if(campoTituloFilme.value.length >= 200){
        return alert("Quantidade máxima de caracteres é de 200");
    }

    // CORRIGIDO: Trocado console.log por alert para o usuário ver na tela
    if(campoTituloOriginal.value.trim() == ""){
        return alert('Preencha o campo Titulo Original');
    }

    if(campoTituloOriginal.value.length <= 1){
        return alert ("Quantidade de caracteres minima é de 1");
    }

    if(campoTituloOriginal.value.length >= 200){
        return alert ("Quantidade máxima de caracteres é de 200");
    }

    // SÓ CHEGA AQUI SE PASSAR EM TODAS AS VALIDAÇÕES ACIMA:
    console.log("Título:", campoTituloFilme.value);
    console.log("Original:", campoTituloOriginal.value);
}
