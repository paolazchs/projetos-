let numeroInicial
let numeros = []

function novoJogo() {
    window.location.reload()
}

function iniciar() {
    numeroInicial = parseInt(Math.random() * 100)
    console.log(numeroInicial)
}

function tentativas() {
    const tentativa = Number(document.getElementById("palpite").value)
    numeros.push(' ' + tentativa)
    document.getElementById("historico").innerHTML = numeros

    document.getElementById("numeroVez").innerHTML = tentativa

    document.getElementById("numTentativas").innerHTML = numeros.length

    if (numeros.length <= 10) {
        if (tentativa == numeroInicial) {
            document.getElementById("resultado").innerHTML = "Você acertou!"
            document.getElementById("palpite").setAttribute('Readonly', 'Readonly')
        } else if (tentativa > numeroInicial) {
            document.getElementById("resultado").innerHTML = "Chutou alto!! Tente um número menor"
        } else {
            document.getElementById("resultado").innerHTML = "Chutou baixo!! Tente um número maior"
        }
    } else {
        document.getElementById("resultado").innerHTML = "Números de tentativas esgotou!!!"
        document.getElementById("palpite").setAttribute('Readonly', 'Readonly')
    }
}