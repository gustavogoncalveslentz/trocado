const botaoDespesa = document.querySelector(".acoes__botao--despesa");
const modalDespesa = document.querySelector("#despesa-modal");
const fecharDespesa = document.querySelector("#fechar-despesa");
const dataDespesa = document.querySelector("#despesa-data");
const formularioDespesa = document.querySelector("#despesa-form");
const campoValor = document.querySelector("#despesa-valor");
const campoNome = document.querySelector("#despesa-nome");
const listaHistorico = document.querySelector(".historico__lista");

botaoDespesa.addEventListener("click", function () {
  dataDespesa.textContent = new Date().toLocaleDateString("pt-BR");
  modalDespesa.showModal();
});

fecharDespesa.addEventListener("click", function () {
  modalDespesa.close();
});

campoValor.addEventListener("input", function () {
  const centavos = campoValor.value.replace(/\D/g, "");
  campoValor.value = (Number(centavos) / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
});

formularioDespesa.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const item = document.createElement("div");
  item.className = "historico__item historico__item--carro";

  const icone = document.createElement("img");
  icone.className = "historico__icone";
  icone.src = "assets/despesa.svg";
  icone.alt = "";

  const nome = document.createElement("span");
  nome.className = "historico__descricao historico__descricao--despesa";
  nome.textContent = campoNome.value;

  const valorWrap = document.createElement("span");
  valorWrap.className = "historico__valor-wrap";

  const valor = document.createElement("span");
  valor.className = "historico__valor historico__valor--despesa";
  valor.textContent = Number(campoValor.value.replace(",", ".")).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const botaoRemover = document.createElement("img");
  botaoRemover.className = "historico__icone historico__icone--valor";
  botaoRemover.src = "assets/close.svg";
  botaoRemover.alt = "";
  botaoRemover.setAttribute("aria-hidden", "true");

  valorWrap.append(valor, botaoRemover);
  item.append(icone, nome, valorWrap);
  listaHistorico.prepend(item);

  formularioDespesa.reset();
  modalDespesa.close();
});