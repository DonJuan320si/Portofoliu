// Cache the DOM
var button = document.getElementById("button")
var nume = document.getElementById("nume")
var prenume = document.getElementById("prenume")
var experiente = document.getElementById("experiente")
var asteptari = document.getElementById("asteptari")

// Add event listener
button.addEventListener("click", altaViata)

// Define function
function altaViata() {
	nume.innerHTML = "GT3 Driver"
	prenume.innerHTML = "BMW"
	experiente.innerHTML = "Fug de spate si de politie"
	asteptari.innerHTML = "320si WTCCs"
}