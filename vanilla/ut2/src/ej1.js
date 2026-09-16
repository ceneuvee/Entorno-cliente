function ej1() {
let alturaM = 1.80
let masaM = 80
let alturaJ = 1.65
let masaJ = 70

const imc = (masa,altura) => {
    return (masa / (altura * altura))
}

let imcMarcos = imc(masaM,alturaM)
let imcJuan = imc(masaJ,alturaJ)

let marcosEsMayor = imcMarcos > imcJuan

console.log("Tiene Marcos un IMC mayor que Juan? " + marcosEsMayor)
}