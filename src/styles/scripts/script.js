let selectedOption = null;

const container1 = document.getElementById("container-1");
const container2 = document.getElementById("container-2");

function selecionar(id) {
    const botoes = document.querySelectorAll(".option");

    botoes.forEach((option) => {
        option.classList.remove("selected");
    });

    const botaoSelecionado = document.getElementById(id);
    botaoSelecionado.classList.add("selected");

    selectedOption = botaoSelecionado.textContent;
}

function direcionar() {
    container1.style.display = "none";
    container2.style.display = "flex";
    atualizarTexto();
}

function back() {
    container1.style.display = "flex";
    container2.style.display = "none";
    selectedOption = null;

    const botoes = document.querySelectorAll(".option");
    botoes.forEach((option) => {
        option.classList.remove("selected");
    });
}

function atualizarTexto() {
    const textoSelecionado = document.getElementById("selected");
    textoSelecionado.textContent = `You selected ${selectedOption} out of 5`;
}