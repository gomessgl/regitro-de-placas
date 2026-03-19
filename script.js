function banco() {
    return JSON.parse(localStorage.getItem("parking") || "[]")
}

function salvar(b) {
    localStorage.setItem("parking", JSON.stringify(b))
}

function ir(p) {

    document.querySelectorAll(".page").forEach(e => e.classList.remove("active"))
    document.querySelectorAll(".tab").forEach(e => e.classList.remove("active"))

    if (p === "entrada") {
        entrada.classList.add("active")
        t1.classList.add("active")
    }

    if (p === "lista") {
        lista.classList.add("active")
        t2.classList.add("active")
        desenhar()
    }

    if (p === "relatorio") {
        relatorio.classList.add("active")
        t3.classList.add("active")
        relatorioDados()
    }

}

function registrar() {

    let placa = placaInput.value.trim().toUpperCase()

    if (!placa) {
        mostrarMensagem("Digite a placa", "erro")
        return
    }

    let b = banco()

    b.unshift({
        id: Date.now(),
        placa: placa,
        entrada: new Date().toLocaleTimeString("pt-BR", { hour: '2-digit', minute: '2-digit' }),
        pago: false,
        valor: 0
    })

    salvar(b)

    placaInput.value = ""

    mostrarMensagem("Placa registrada com sucesso", "sucesso")

}

function desenhar() {

    let busca = buscar.value.toUpperCase()

    let b = banco()

    listaCarros.innerHTML = ""

    b.filter(v => v.placa.includes(busca)).forEach(v => {

        let div = document.createElement("div")

        div.className = "placa" + (v.pago ? " pago" : "")

        div.innerHTML = `
<div class="info">

<div class="placaNumero">${v.placa}</div>

<div class="entradaHora">
Entrada: ${v.entrada}
</div>

${v.pago ? `<div class="valorPago">Pago: R$ ${v.valor}</div>` : ``}

</div>

<div class="acoes">

${!v.pago ? `<button class="btnPay" onclick="pagar(${v.id})">Pagar</button>` : ""}

<button class="btnRemove" onclick="remover(${v.id})">X</button>

</div>
`

        listaCarros.appendChild(div)

    })

}

let idAtual = null

function pagar(id) {
    idAtual = id
    document.getElementById("modalPagamento").style.display = "flex"
}

function remover(id) {

    let b = banco().filter(v => v.id !== id)

    salvar(b)

    desenhar()

}

function limparDia() {

    if (confirm("Apagar todos os registros?")) {

        localStorage.removeItem("parking")

        desenhar()

    }

}

function relatorioDados() {

    let b = banco()

    let totalVeiculos = b.length
    let pagosVeiculos = b.filter(v => v.pago).length
    let valor = b.reduce((s, v) => s + v.valor, 0)

    document.getElementById("total").innerText = totalVeiculos
    document.getElementById("pagos").innerText = pagosVeiculos
    document.getElementById("valor").innerText = "R$ " + valor

}
function mostrarMensagem(texto, tipo = "sucesso") {

    let msg = document.getElementById("mensagem")

    if (!msg) return

    msg.innerText = texto

    msg.className = "mensagem show " + tipo

    setTimeout(() => {
        msg.classList.remove("show")
    }, 2500)

}
function fecharModal() {
    document.getElementById("modalPagamento").style.display = "none"
}

function confirmarPagamento() {

    let valor = document.getElementById("valorInput").value

    if (!valor) {
        mostrarMensagem("Digite o valor", "erro")
        return
    }

    valor = Number(valor)

    let b = banco()

    b = b.map(v => {
        if (v.id === idAtual) {
            v.pago = true
            v.valor = valor
        }
        return v
    })

    salvar(b)

    fecharModal()

    document.getElementById("valorInput").value = ""

    mostrarMensagem("Pagamento registrado", "sucesso")

    desenhar()

}
function setValor(v) {
    document.getElementById("valorInput").value = v
}