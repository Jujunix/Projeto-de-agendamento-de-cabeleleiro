import dayjs from "dayjs"

import {scheduleNew} from "../../services/schedule-new.js"
import {schedulesDay} from "../schedule/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectDate = document.getElementById("date")


// Data atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// Carrega a data atual.
selectDate.value = inputToday

// Define a data mínima como sendo a data atual.
selectDate.min = inputToday

form.onsubmit = async (event) =>{
    // Previne o comportamento padrão de carregar a página
    event.preventDefault()
    
    // Exibe um alerta de sucesso
    try {
        // Recuperando o nome do cliente
        const name = clientName.value.trim()

        if(!name){
            return alert("Informe o nome do cliente!")
        }
        // Recupera o horário selecionado
        const hourSelected = document.querySelector(".hour-selected")


        // Recupera o horário selecionado
        if(!hourSelected){
        return alert("Selecione a hora")
    } 

    // Recupera somente a hora
    const [hour] = hourSelected.innerText.split(":")
    

    // Insere a hora na data
    const when = dayjs(selectDate.value).add(hour, 'hour')


    // Gera um id como string
    const id = String(new Date().getTime())
    
    // Faz o agendamento
    await scheduleNew({
        id,
        name,
        when,
    })

    // Recarrega o agendamento
    await schedulesDay()

    // Limpa o input de nome do cliente
    clientName.value=""

}   catch (error) {
    alert("Não foi possível realizar o agendamento")
    console.log(error)
    }
}
