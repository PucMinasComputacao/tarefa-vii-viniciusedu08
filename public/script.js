var nome = prompt("Digite seu nome: ")

var renda = Number(prompt("Digite sua renda mensal: R$"))
while (isNaN(renda)) {
    renda = Number(prompt("Valor inválido. Digite sua renda mensal: R$"))
}

var qnt_despesas = Number(prompt("Digite a quantidade de despesas: "))

if (qnt_despesas < 1) {
    qnt_despesas = 1
}
if (qnt_despesas > 5) {
    qnt_despesas = 5
}

var total_despesas = 0

for (let cont = 1; cont <= qnt_despesas; cont++) {
    let valor = Number(prompt(`Digite o valor da Despesa ${cont}: R$`))
    
    while (isNaN(valor)) {
        valor = Number(prompt(`Valor inválido. Digite a Despesa ${cont}: R$`))
    }

    total_despesas += valor
}

var mensagem = ""
var sobra = renda - total_despesas

if (total_despesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou."
} else {
    if (sobra >= 0.3 * renda) {
        mensagem = "✅ Ótimo: boa margem de sobra."
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra."
    }
}

var resultado =
    "Nome: " + nome +
    "\nRenda: R$ " + renda.toFixed(2) +
    "\nTotal de despesas: R$ " + total_despesas.toFixed(2) +
    "\nSobra: R$ " + sobra.toFixed(2) +
    "\nMensagem: " + mensagem

console.log(resultado)
alert(resultado)