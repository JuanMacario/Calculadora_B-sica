
const cuadroInput = document.querySelector('#Input')
const botonesCalculadora = document.querySelector('#botonesCalcular')

let operacion = []

const dibujarOperacion = (valor) => {
    let molde = ''
    cuadroInput.innerHTML = ''
    operacion.push(valor)

    for (let elemento of operacion) {
        molde += elemento.toString()
    }
    console.log(operacion)
    moldeHtml = `<input id="CajaActual" type="text" readonly value="${molde}"/>`
    cuadroInput.innerHTML = moldeHtml
}

botonesCalculadora.addEventListener('click', (event) => {

    if (event.target.classList.contains('boton')) {
        let valorBoton = event.target.value
        dibujarOperacion(valorBoton)
    }
})