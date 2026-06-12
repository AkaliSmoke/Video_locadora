function fnValidacao(event) {
    if (event) event.preventDefault();

    const campoTituloFilme = document.getElementById("tituloFilme");
    const campoTituloOriginal = document.getElementById("tituloOriginal");
    const campoAnoProducao = document.getElementById("anoProducao");
    const campoDataLancamento = document.getElementById("dataLancamento");
    const campoDuracaoMinutos = document.getElementById("duracaoMinutos");
    const campoGeneroPrincipal = document.getElementById("generoPrincipal");
    const campoSubGenero = document.getElementById("subgenero");
    const campoClassificacao = document.getElementById("classificacao");
    const campoPaisOrigem = document.getElementById("paisOrigem");
    const campoIdiomaOriginal = document.getElementById("idiomaOriginal");
    const campoDiretor = document.getElementById("diretor");
    const campoProdutora = document.getElementById("produtora");
    const campoDistribuidora = document.getElementById("distribuidora");
    const campoOrcamento = document.getElementById("orcamento");
    const campoReceitaBilheteria = document.getElementById("receitaBilheteria");
    const campoNotaMedia = document.getElementById("notaMedia");
    const campoStatus = document.getElementById("status");
    const campoStreaming = document.getElementById("streaming");

    if (campoTituloFilme.value.trim() == "") {
        return alert('Preencha o campo Título do Filme');
    }
    if (campoTituloFilme.value.length > 200) {
        return alert("Quantidade máxima de caracteres para o Título do Filme é de 200");
    }

    if (campoTituloOriginal.value.trim() !== "") {
        if (campoTituloOriginal.value.length > 200) {
            return alert("Quantidade máxima de caracteres para o Título Original é de 200");
        }
    }

    if (campoAnoProducao.value.trim() == "") {
        return alert('Preencha o campo Ano de Produção');
    }
    if (isNaN(parseInt(campoAnoProducao.value)) || parseInt(campoAnoProducao.value) < 1888 || parseInt(campoAnoProducao.value) > 2031) {
        return alert("Ano de Production inválido. Deve ser um número entre 1888 e 2031");
    }

    if (campoDataLancamento.value.trim() == "") {
        return alert('Preencha o campo Data de Lançamento');
    }
    if (isNaN(new Date(campoDataLancamento.value).getTime())) {
        return alert("Data de Lançamento inexistente ou em formato inválido");
    }

    if (campoDuracaoMinutos.value.trim() == "") {
        return alert('Preencha o campo Duração');
    }
    if (isNaN(parseInt(campoDuracaoMinutos.value)) || parseInt(campoDuracaoMinutos.value) < 1 || parseInt(campoDuracaoMinutos.value) > 600) {
        return alert("A duração deve ser um número inteiro entre 1 e 600 minutos");
    }

    if (campoGeneroPrincipal.value.trim() == "" || campoGeneroPrincipal.value == "selecione") {
        return alert('Selecione um Gênero Principal válido');
    }

    if (campoSubGenero.value.trim() !== "" && campoSubGenero.value == "invalido") {
        return alert('Selecione um Subgênero cadastrado');
    }

    if (campoClassificacao.value.trim() == "") {
        return alert('Preencha a Classificação Indicativa');
    }
    if (!["Livre", "10", "12", "14", "16", "18"].includes(campoClassificacao.value)) {
        return alert("Classificação Indicativa inválida");
    }

    if (campoPaisOrigem.value.trim() == "" || campoPaisOrigem.value == "invalido") {
        return alert('Selecione um País de Origem válido');
    }

    if (campoIdiomaOriginal.value.trim() == "") {
        return alert('Preencha o campo Idioma Original');
    }

    if (campoDiretor.value.trim() == "") {
        return alert('Preencha o campo Diretor');
    }
    if (campoDiretor.value.length > 150) {
        return alert("O nome do diretor deve ter no máximo 150 caracteres");
    }
    if (/^\d+$/.test(campoDiretor.value.trim())) {
        return alert("O nome do diretor não pode conter apenas números");
    }

    if (campoProdutora.value.trim() !== "") {
        if (campoProdutora.value.length > 200) {
            return alert("O nome da produtora deve ter no máximo 200 caracteres");
        }
    }

    if (campoDistribuidora.value.trim() !== "") {
        if (campoDistribuidora.value.length > 200) {
            return alert("O nome da distribuidora deve ter no máximo 200 caracteres");
        }
    }

    if (campoOrcamento.value.trim() !== "") {
        if (isNaN(parseFloat(campoOrcamento.value)) || parseFloat(campoOrcamento.value) < 0) {
            return alert("O orçamento deve ser um valor numérico positivo");
        }
    }

    if (campoReceitaBilheteria.value.trim() !== "") {
        if (isNaN(parseFloat(campoReceitaBilheteria.value)) || parseFloat(campoReceitaBilheteria.value) < 0) {
            return alert("A receita de bilheteria deve ser um valor numérico positivo");
        }
    }

    if (campoNotaMedia.value.trim() !== "") {
        if (isNaN(parseFloat(campoNotaMedia.value.replace(',', '.'))) || parseFloat(campoNotaMedia.value.replace(',', '.')) < 0.0 || parseFloat(campoNotaMedia.value.replace(',', '.')) > 10.0) {
            return alert("A nota média deve ser um valor decimal entre 0,0 e 10,0");
        }
    }

    if (campoStatus.value.trim() == "") {
        return alert('Selecione o Status do filme');
    }
    if (!['Em Produção', 'Pós-Produção', 'Lançado', 'Cancelado', 'Arquivado'].includes(campoStatus.value)) {
        return alert("Status inválido");
    }

    if (campoStreaming.value.trim() !== "") {
        if (campoStreaming.value !== 'Sim' && campoStreaming.value !== 'Não') {
            return alert("Disponibilidade para streaming aceita apenas 'Sim' ou 'Não'");
        }
    }

    alert("Todos os dados estão válidos! Enviando formulário...");

    console.log("Título:", campoTituloFilme.value);
    console.log("Original:", campoTituloOriginal.value);
    console.log("Ano de Produção:", campoAnoProducao.value);
    console.log("Data de Lançamento:", campoDataLancamento.value);
    console.log("Duração em Minutos:", campoDuracaoMinutos.value);
    console.log("Gênero Principal:", campoGeneroPrincipal.value);
    console.log("Subgênero:", campoSubGenero.value);
    console.log("Classificação:", campoClassificacao.value);
    console.log("País de Origem:", campoPaisOrigem.value);
    console.log("Idioma Original:", campoIdiomaOriginal.value);
    console.log("Diretor:", campoDiretor.value);
    console.log("Produtora:", campoProdutora.value);
    console.log("Distribuidora:", campoDistribuidora.value);
    console.log("Orçamento:", campoOrcamento.value);
    console.log("Receita de Bilheteria:", campoReceitaBilheteria.value);
    console.log("Nota Média:", campoNotaMedia.value);
    console.log("Status:", campoStatus.value);
    console.log("Streaming:", campoStreaming.value);
}