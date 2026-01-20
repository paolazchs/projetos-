function calcularTip() {
    let valor = Number(document.getElementById("valorConta").value)
    let per = Number(document.getElementById("porcentagem").value)
    let pessoas = Number(document.getElementById("pessoas").value)

    let gorjeta = valor * (per/100)

    let valorTotal = valor + gorjeta

    let porPessoa = pessoas > 0 ? valorTotal / pessoas : 0

    document.getElementById("valorGorjeta").innerHTML = gorjeta.toFixed(2)

    document.getElementById("valorTotal").innerHTML = valorTotal.toFixed(2)

    document.getElementById("porPessoa").innerHTML = porPessoa.toFixed(2)
}