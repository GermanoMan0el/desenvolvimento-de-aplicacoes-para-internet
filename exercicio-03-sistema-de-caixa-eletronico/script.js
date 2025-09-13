let start = true
let deposit = 0

while(start) {
    let option = prompt("Digite um das opções: \n1. Depositar\n2. Sacar \n3. Consultar\n4. Sair")

    if (option === '1') {
        let amount_to_deposit = Number(prompt("Digite o valor que você quer depositar: "))
        let verify = prompt(`O valor que você quer depositar é ${amount_to_deposit} ? [SIM/ NÃO]`)

        if (verify === "Sim" || verify === "SIM" || verify === 'sim') {
            deposit = deposit + amount_to_deposit
        }

    } else if (option === '2') {
        let amount_to_withdraw = Number(prompt("Digite o valor que você deseja sacar: "))
        let verify = prompt(`O valor que você quer sacar é ${amount_to_withdraw} ? [Sim/NÃO]`)

        if (verify === "Sim" || verify === "SIM" || verify === 'sim') {
            if (amount_to_withdraw > deposit) {
                alert("Saldo insuficiente!")
                continue
            }

            deposit = deposit - amount_to_withdraw
        }

    } else if (option === '3') {
        alert(`O valor da sua conta é igual a: ${deposit}R$`)

    } else if (option == '4') {
        start = false

    } else {
        alert("Opção inválida, tente novamente...")
    }
}