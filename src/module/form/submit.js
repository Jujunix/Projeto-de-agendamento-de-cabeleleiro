import dayjs from "dayjs"


const form = document.querySelector("form")

const selectDate = document.getElementById("date")


// Data atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// Carrega a data atual.
selectDate.value = inputToday

// Define a data mínima como sendo a data atual.
selectDate.min = inputToday

form.onsubmit = (event) =>{
    // Previne o comportamento padrão de carregar a página
    event.preventDefault()

console.log(("Enviado"))
}