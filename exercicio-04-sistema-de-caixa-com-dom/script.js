// [X] Deposito
// [X] Saque
// [X] Consultar valor da conta

const buttonDeposit = document.querySelector(".deposit")
const buttonWithdrawal = document.querySelector(".withdrawal")
const valueForAddOrRemove = document.querySelector("#value-for-add-or-remove") // input
const valueFinal = document.querySelector("#value-final") // span

buttonDeposit.addEventListener("click", () => {
    valueFinal.innerHTML = Number(valueForAddOrRemove.value) + Number(valueFinal.textContent)
    valueForAddOrRemove.value = ""
})

buttonWithdrawal.addEventListener("click", () => {
    valueFinal.innerHTML = Number(valueFinal.textContent) - Number(valueForAddOrRemove.value)
    valueForAddOrRemove.value = ""
})

