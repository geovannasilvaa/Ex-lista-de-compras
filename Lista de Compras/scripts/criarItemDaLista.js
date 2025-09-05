import gerarDiaDaSemana from "./gerarDiaDaSemana.js";

export const inputItem = document.getElementById("input-item");

let contador = 0;

export function criarItemDaLista() {
    if (inputItem.value === "") {
        alert("Por favor, insira um item!");
        return;
    }

    const itemDaLista = document.createElement("li");
    const containerItemDaLista = document.createElement("div");
    containerItemDaLista.classList.add("lista-item-container");

    
    const inputCheckBox = document.createElement("input");
    inputCheckBox.type = "checkbox";
    inputCheckBox.id = "checkbox-" + contador++;

    
    const nomeItem = document.createElement("span");
    nomeItem.innerText = inputItem.value;

    
    const textoData = document.createElement("span");
    textoData.classList.add("texto-data");
    textoData.textContent = ` (${gerarDiaDaSemana()})`;

    
    inputCheckBox.addEventListener("change", function () {
        nomeItem.style.textDecoration = inputCheckBox.checked ? "line-through" : "none";
    });

    
    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";
    botaoEditar.classList.add("botao-editar");
    botaoEditar.addEventListener("click", () => {
        const novoTexto = prompt("Edite o item:", nomeItem.textContent);
        if (novoTexto) {
            nomeItem.textContent = novoTexto;
        }
    });

    
    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "🗑 Excluir";
    botaoExcluir.classList.add("botao-excluir");
    botaoExcluir.addEventListener("click", () => {
        itemDaLista.remove();
    });

    
    containerItemDaLista.appendChild(inputCheckBox);
    containerItemDaLista.appendChild(nomeItem);
    containerItemDaLista.appendChild(textoData);
    containerItemDaLista.appendChild(botaoEditar);
    containerItemDaLista.appendChild(botaoExcluir);

    itemDaLista.appendChild(containerItemDaLista);
    return itemDaLista;
}