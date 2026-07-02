let addBtn = document.querySelector(".add-btn")
let deleteBtn = document.querySelector(".remove-btn")
let modalCont = document.querySelector(".modal-cont")
let taskArea = document.querySelector(".textArea-cont")
let mainCont = document.querySelector(".main-cont")

// Modal visibility flag
let isModalContVisible = false

// Default ticket color
let ticketColor = "lightpink"

let lockClass = "fa-lock"
let unLockClass = "fa-unlock"

// Selected ticket for deletion
let selectedTicket = null

// ---------------- ADD BUTTON ----------------

addBtn.addEventListener("click", function () {

    isModalContVisible = !isModalContVisible

    if (isModalContVisible) {
        modalCont.style.display = "flex"
    } else {
        modalCont.style.display = "none"
    }
})

// ---------------- PRIORITY COLOR SELECTION ----------------

let priorityColors = document.querySelectorAll(".priority-color")

for (let i = 0; i < priorityColors.length; i++) {

    priorityColors[i].addEventListener("click", function () {

        for (let j = 0; j < priorityColors.length; j++) {
            priorityColors[j].classList.remove("active")
        }

        priorityColors[i].classList.add("active")

        ticketColor = priorityColors[i].classList[0]
    })
}

// ---------------- CREATE TICKET ----------------

modalCont.addEventListener("keydown", function (event) {

    if (event.key === "Shift") {

        let taskText = taskArea.value.trim()

        if (taskText === "") {
            alert("Please enter a task first!")
            return
        }

        let ticketCont = document.createElement("div")
        ticketCont.setAttribute("class", "ticket-cont")

        let ticketId = crypto.randomUUID().slice(0, 12)

        ticketCont.innerHTML = `
            <div class="ticket-color ${ticketColor}" style="background-color:${ticketColor}"></div>
            <div class="ticket-id">${ticketId}</div>
            <div class="task-area">${taskText}</div>
            <div class="ticket-lock">
                <i class="fa-solid fa-lock"></i>
            </div>
        `

        mainCont.append(ticketCont)

        // Hide modal
        modalCont.style.display = "none"
        isModalContVisible = false

        // Clear textarea
        taskArea.value = ""

        // Attach functionality
        handleLock(ticketCont)
        handleColor(ticketCont)
    }
})

// ---------------- LOCK / UNLOCK ----------------

function handleLock(ticket) {

    let ticketLockCont = ticket.querySelector(".ticket-lock")
    let ticketLockIcon = ticketLockCont.children[0]
    let ticketTextArea = ticket.querySelector(".task-area")

    ticketLockIcon.addEventListener("click", function () {

        if (ticketLockIcon.classList.contains(lockClass)) {

            ticketLockIcon.classList.remove(lockClass)
            ticketLockIcon.classList.add(unLockClass)

            ticketTextArea.setAttribute("contenteditable", "true")

        } else {

            ticketLockIcon.classList.remove(unLockClass)
            ticketLockIcon.classList.add(lockClass)

            ticketTextArea.setAttribute("contenteditable", "false")
        }
    })
}

// ---------------- CHANGE TICKET COLOR ----------------

function handleColor(ticket) {

    let ticketColorBand = ticket.querySelector(".ticket-color")

    ticketColorBand.addEventListener("click", function () {

        let colors = [
            "lightpink",
            "lightgreen",
            "lightblue",
            "black"
        ]

        let currentColor

        for (let i = 0; i < colors.length; i++) {
            if (ticketColorBand.classList.contains(colors[i])) {
                currentColor = colors[i]
                break
            }
        }

        let currentIdx = colors.indexOf(currentColor)
        let nextIdx = (currentIdx + 1) % colors.length

        let newColor = colors[nextIdx]

        ticketColorBand.classList.remove(currentColor)
        ticketColorBand.classList.add(newColor)

        ticketColorBand.style.backgroundColor = newColor
    })
}

// ---------------- SELECT TICKET ----------------

mainCont.addEventListener("click", function (event) {

    let ticket = event.target.closest(".ticket-cont")

    if (!ticket) return

    let allTickets = document.querySelectorAll(".ticket-cont")

    allTickets.forEach(function (ticket) {
        ticket.classList.remove("selected-ticket")
    })

    ticket.classList.add("selected-ticket")

    selectedTicket = ticket
})

// ---------------- DELETE SELECTED TICKET ----------------

deleteBtn.addEventListener("click", function () {

    if (selectedTicket) {

        selectedTicket.remove()

        selectedTicket = null

    } else {

        alert("Please select a task first.")
    }
})

// ---------------- FILTER TICKETS ----------------

let filterColors = document.querySelectorAll(".color")

for (let i = 0; i < filterColors.length; i++) {

    filterColors[i].addEventListener("click", function () {

        let selectedColor = filterColors[i].classList[0]

        let allTickets = document.querySelectorAll(".ticket-cont")

        for (let j = 0; j < allTickets.length; j++) {

            let ticketColorBand =
                allTickets[j].querySelector(".ticket-color")

            if (ticketColorBand.classList.contains(selectedColor)) {

                allTickets[j].style.display = "block"

            } else {

                allTickets[j].style.display = "none"
            }
        }
    })

    // Double-click any filter color to show all tickets

    filterColors[i].addEventListener("dblclick", function () {

        let allTickets = document.querySelectorAll(".ticket-cont")

        for (let j = 0; j < allTickets.length; j++) {
            allTickets[j].style.display = "block"
        }
    })
}