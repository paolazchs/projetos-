function somar(){
    const num1 = Number(document.getElementById("n1").value)
    const num2 = Number(document.getElementById("n2").value)
    let resultado = document.getElementById("resultado").value

    resultado = Number(num1 + num2)

    document.getElementById("resultado").innerHTML = resultado
}

function sub(){
    const num1 = Number(document.getElementById("n1").value)
    const num2 = Number(document.getElementById("n2").value)
    let resultado = document.getElementById("resultado").value

    resultado = Number(num1 - num2)

    document.getElementById("resultado").innerHTML = resultado
}

function div(){
    const num1 = Number(document.getElementById("n1").value)
    const num2 = Number(document.getElementById("n2").value)
    let resultado = document.getElementById("resultado").value

    resultado = Number(num1 / num2)

    document.getElementById("resultado").innerHTML = resultado
}

function mult(){
    const num1 = Number(document.getElementById("n1").value)
    const num2 = Number(document.getElementById("n2").value)
    let resultado = document.getElementById("resultado").value

    resultado = Number(num1 * num2)

    document.getElementById("resultado").innerHTML = resultado
}


