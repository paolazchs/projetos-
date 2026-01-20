let cores = [ 'Red' , 'Blue' , 'Yellow' , 'Purple', 'Orange' , 'Grey', 'Pink', 'Green', 'Brown']
const botao = document.getElementById("btn")
const color = document.getElementById("color")

btn.addEventListener("click", function(){
    let aleatoria = corAleatoria()
    document.body.style.background = cores[aleatoria]
    color.textContent = cores[aleatoria]
})

function corAleatoria() {
    return parseInt(Math.random() * cores.length)
}