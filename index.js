/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const meterToFeet = 3.281
const literToGallon = 0.264
const kiloToPound = 2.204

const inputEl = document.getElementById("ustry")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
const converter = document.getElementById("btn")


converter.addEventListener("click", function (){
    let baseValue= Number(inputEl.value)
     if (!baseValue && baseValue !== 0)
         return

    //length
    const feet = (meterToFeet *baseValue ).toFixed(3)
    const meter = (meterToFeet/baseValue).toFixed(3)
    lengthEl.textContent=`${baseValue} meters = ${feet} feet |  ${baseValue} feet = ${meter} meters `


    //liter

    const gallons = (baseValue * literToGallon).toFixed(3)
    const liters = (baseValue / literToGallon).toFixed(3)
    volumeEl.textContent = `${baseValue} liters = ${gallons} gallons |  ${baseValue} gallons = ${liters} liters`

    //kg
    const kilos = (baseValue * kiloToPound).toFixed(3)
    const pound = (baseValue/kiloToPound).toFixed(3)
    massEl.textContent = `${baseValue} kilograms = ${kilos} pounds |  ${baseValue} pounds = ${pound} kilograms`

})