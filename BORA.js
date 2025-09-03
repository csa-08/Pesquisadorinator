function pesquisar() {
    let section = document.getElementById("resultados-pesquisa");

    let campoPesquisa = document.getElementById("campo-pesquisa").value;


    if (!campoPesquisa) {
        section.innerHTML = "<p>Tem nada aí</p>" 
        return
    }; 

    campoPesquisa = campoPesquisa.toLowerCase();

    let produto = "" ;
    let titulo = "";
    let descricao = "";
    let tipo = "";

for (let dado of informacoes) {
    titulo = titulo.toLowerCase();
    descricao = descricao.toLowerCase();
    tipo = tipo.toLowerCase()
    
    if (dado.titulo.includes(campoPesquisa) || dado.descricao.includes(campoPesquisa) || dado.tipo.includes(campoPesquisa)) {
produto += `<div class="item-resultado">
        <h2>${dado.titulo}</h2>
        <p class="descricao-meta">
            ${dado.descricao}
        </p>
        <a href="${dado.more}" target="_blank">Veja mais aqui</a>
        </div> 
    `;
        };
    }
    if (!produto){
        section.innerHTML = "<p>Não encontrado</p>"
        return
    };
    section.innerHTML = produto;
}