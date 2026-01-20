let lista = []

function adicionarItem(){
    const item = document.getElementById("item")

    let id = lista.length + 1;

    lista.push(item.value)

    document.getElementById("listaAtual").innerHTML += `<tr><td>${id}</td><td>${item.value}</td></tr>`
}

function limparLista() {
    document.getElementById("listaAtual").innerHTML = ''
}
