// ========================================
// ELEMENTOS DO DOM
// ========================================

const paymentValue = document.getElementById("paymentValue");
const calculateButton = document.getElementById("calculateButton");

const parkingTime = document.getElementById("parkingTime");
const parkingMessage = document.getElementById("parkingMessage");

const paidValue = document.getElementById("paidValue");
const parkingDuration = document.getElementById("parkingDuration");
const changeValue = document.getElementById("changeValue");

// ========================================
// VALOR REAL DIGITADO
// ========================================

// Guarda somente os números digitados.
// Exemplo: "123" representa R$ 1,23.

let rawValue = "";

// ========================================
// MÁSCARA DO VALOR
// ========================================

function atualizarDisplay() {

    if (rawValue === "") {
        paymentValue.value = "";
        return;
    }

    // 1 número → 1,00
    if (rawValue.length === 1) {

        paymentValue.value = `${rawValue},00`;

        return;
    }

    // 2 números → 1,20
    if (rawValue.length === 2) {

        paymentValue.value =
            `${rawValue[0]},${rawValue[1]}0`;

        return;
    }

    // 3 números → 1,23
    paymentValue.value =
        `${rawValue[0]},${rawValue[1]}${rawValue[2]}`;
}

// ========================================
// DIGITAÇÃO DO VALOR
// ========================================

paymentValue.addEventListener("keydown", function (event) {

    // Permite apagar
    if (event.key === "Backspace") {

        rawValue = rawValue.slice(0, -1);

        atualizarDisplay();

        event.preventDefault();

        return;
    }

    // Permite apagar tudo
    if (event.key === "Delete") {

        rawValue = "";

        atualizarDisplay();

        event.preventDefault();

        return;
    }

    // Permite somente números
    if (/^\d$/.test(event.key)) {

        // Limite de 3 números
        if (rawValue.length >= 3) {

            event.preventDefault();

            return;
        }

        rawValue += event.key;

        atualizarDisplay();

        event.preventDefault();

        return;
    }

    // Permite teclas de navegação e controle
    if (
        event.key === "Tab" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight" ||
        event.key === "Home" ||
        event.key === "End"
    ) {
        return;
    }

    // Bloqueia qualquer outro caractere
    event.preventDefault();
});

// ========================================
// COLAR VALOR
// ========================================

paymentValue.addEventListener("paste", function (event) {

    event.preventDefault();

    const pastedValue =
        event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 3);

    rawValue = pastedValue;

    atualizarDisplay();
});

// ========================================
// CLASSE PARQUÍMETRO
// ========================================

class Parquimetro {

    constructor(valorPago) {

        this.valorPago = valorPago;

        // REGRAS DO PARQUÍMETRO
        this.tarifaMinutos = 30;
        this.valorMaximo = 4;

        // RESULTADOS
        this.tempo = 0;
        this.troco = 0;
    }

    validarPagamento() {

        if (isNaN(this.valorPago)) {
            return false;
        }

        if (this.valorPago < 1) {
            return false;
        }

        return true;
    }

    calcularTempo() {

        const valorUtilizado = Math.min(
            Math.floor(this.valorPago),
            this.valorMaximo
        );

        this.tempo =
            valorUtilizado * this.tarifaMinutos;
    }

    calcularTroco() {

        const valorUtilizado = Math.min(
            Math.floor(this.valorPago),
            this.valorMaximo
        );

        this.troco =
            this.valorPago - valorUtilizado;
    }
}

// ========================================
// FORMATAÇÃO DE DINHEIRO
// ========================================

function formatarMoeda(valor) {

    return valor
        .toFixed(2)
        .replace(".", ",");
}

// ========================================
// BOTÃO DE CÁLCULO
// ========================================

calculateButton.addEventListener("click", function () {

    // Nenhum valor digitado
    if (rawValue === "") {

        parkingMessage.textContent =
            "VALOR INSUFICIENTE";

        parkingTime.textContent =
            "--:--";

        paidValue.textContent =
            "R$ 0,00";

        parkingDuration.textContent =
            "-- min";

        changeValue.textContent =
            "R$ 0,00";

        return;
    }

    // ========================================
    // CONVERSÃO
    // ========================================

    let value;

    if (rawValue.length === 1) {

        value = Number(rawValue);

    } else if (rawValue.length === 2) {

        value = Number(rawValue) / 10;

    } else {

        value = Number(rawValue) / 100;
    }

    // ========================================
    // CRIA O PARQUÍMETRO
    // ========================================

    const parquimetro =
        new Parquimetro(value);

    // ========================================
    // VALIDAÇÃO
    // ========================================

    if (!parquimetro.validarPagamento()) {

        parkingMessage.textContent =
            "VALOR INSUFICIENTE";

        parkingTime.textContent =
            "--:--";

        paidValue.textContent =
            "R$ 0,00";

        parkingDuration.textContent =
            "-- min";

        changeValue.textContent =
            "R$ 0,00";

        return;
    }

    // ========================================
    // CÁLCULOS
    // ========================================

    parquimetro.calcularTempo();
    parquimetro.calcularTroco();

    // ========================================
    // RESULTADO
    // ========================================

    paidValue.textContent =
        `R$ ${formatarMoeda(parquimetro.valorPago)}`;

    parkingDuration.textContent =
        `${parquimetro.tempo} min`;

    changeValue.textContent =
        `R$ ${formatarMoeda(parquimetro.troco)}`;

    // ========================================
    // DISPLAY PRINCIPAL
    // ========================================

    const horas =
        Math.floor(parquimetro.tempo / 60);

    const minutos =
        parquimetro.tempo % 60;

    parkingTime.textContent =
        `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;

    // ========================================
    // MENSAGEM
    // ========================================

    parkingMessage.textContent =
        "PAGAMENTO APROVADO";
});