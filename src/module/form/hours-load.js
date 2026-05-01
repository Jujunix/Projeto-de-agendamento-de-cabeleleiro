import dayjs from "dayjs"
import {openingHours} from "../../utils/opening-hours.js"
import { hoursClick } from "./hours-click.js"
const hours = document.getElementById("hours")

export function hoursLoad({date, dailySchedules}){
    // Limpa a lista de horários
    hours.innerHTML = ""

    const unavailableHours = dailySchedules.map((schedule)=>
        dayjs(schedule.when).format("HH:mm")
)
    // Obtém a lista de todos os horários ocupados
    

    const opening = openingHours.map((hour) => {
        // Recupera somente a hora
        const [scheduleHour] = hour.split(":")
        
        // Adiciona a hora na date e verifica se está no passado
        const isHouPast =  dayjs(date).add(scheduleHour, "hour").isBefore(dayjs())

        const available = !unavailableHours.includes(hour) && !isHouPast

        return{
            hour,
            available,
        }

    })
    // Renderizar os horários
    opening.forEach(({hour, available})=>{
        const li = document.createElement("li")
        
        li.classList.add("hour")
        li.classList.add(available ? "hour-available" : "hour-unavailable")


        li.textContent = hour

        if (hour === "9:00"){
            hourHeaderadd("Manhã")
        } else if (hour === "13:00"){
            hourHeaderadd("Tarde")
        } else if (hour === "18:00"){
            hourHeaderadd("Noite")
        }
        hours.append(li)
    })

    // Adiciona os eventos de cliques nos horários disponíveis
    hoursClick()
}

function hourHeaderadd(title){
    const header = document.createElement("li")
    header.classList.add("hour-period")
    header.textContent = title

    hours.append(header)
}