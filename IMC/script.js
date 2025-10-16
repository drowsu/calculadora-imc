function CalcularImc(){
    const InputPeso = document.getElementById('peso')
    const InputAltura = document.getElementById('altura')
    const exibeResultado = document.getElementById('resultado')

    const weight = parseFloat(InputPeso.value)
    const height = parseFloat(InputAltura.value)

    const valorIMC = weight / (height*height)

    exibeResultado.textContent = `Seu IMC é: ${valorIMC}`
}