const botaoDespesa = document.querySelector(".acoes__botao--despesa");
const botaoReceita = document.querySelector(".acoes__botao--receita");
const modalDespesa = document.querySelector("#despesa-modal");
const fecharDespesa = document.querySelector("#fechar-despesa");
const dataDespesa = document.querySelector("#despesa-data");
const formularioDespesa = document.querySelector("#despesa-form");
const campoValor = document.querySelector("#despesa-valor");
const campoNome = document.querySelector("#despesa-nome");
const listaHistorico = document.querySelector(".historico__lista");
const totalDespesasElemento = document.querySelector(".saldo__valor-secundario");
const totalReceitasElemento = document.querySelector(".saldo__valor");
const saldoHojeElemento = document.querySelector(".saldo__total-mes");
const rotuloValor = document.querySelector("#despesa-rotulo-valor");
const rotuloNome = document.querySelector("#despesa-rotulo-nome");
const botaoAdicionar = document.querySelector("#adicionar-despesa");
let totalDespesas = 0;
let totalReceitas = 0;
let tipoLancamento = "despesa";

botaoDespesa.addEventListener("click", function () {
  abrirTela("despesa");
});

botaoReceita.addEventListener("click", function () {
  abrirTela("receita");
});

function abrirTela(tipo) {
  tipoLancamento = tipo;
  const nomeTipo = tipo === "despesa" ? "despesa" : "receita";

  rotuloValor.textContent = "Valor da " + nomeTipo;
  rotuloNome.textContent = "Nome da " + nomeTipo;
  botaoAdicionar.textContent = "Adicionar " + nomeTipo;
  botaoAdicionar.className = "acoes__botao acoes__botao--" + nomeTipo + "-form";
  dataDespesa.textContent = new Date().toLocaleDateString("pt-BR");
  modalDespesa.showModal();
}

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

  const valorEmCentavos = Number(campoValor.value.replace(/\D/g, ""));
  const ehDespesa = tipoLancamento === "despesa";

  if (tipoLancamento === "despesa") {
    totalDespesas += valorEmCentavos;
    totalDespesasElemento.textContent = (totalDespesas / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  } else {
    totalReceitas += valorEmCentavos;
    totalReceitasElemento.textContent = (totalReceitas / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  saldoHojeElemento.textContent = ((totalReceitas - totalDespesas) / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const item = document.createElement("div");
  item.dataset.valor = valorEmCentavos;
  item.dataset.tipo = tipoLancamento;
  item.className = tipoLancamento === "despesa"
    ? "historico__item historico__item--carro"
    : "historico__item historico__item--deposito";

  const icone = document.createElement("img");
  icone.className = "historico__icone";
  icone.src = tipoLancamento === "despesa" ? "assets/despesa.svg" : "assets/payment.svg";
  icone.alt = "";

  const nome = document.createElement("span");
  nome.className = tipoLancamento === "despesa"
    ? "historico__descricao historico__descricao--despesa"
    : "historico__descricao";
  nome.textContent = campoNome.value;

  const valorWrap = document.createElement("span");
  valorWrap.className = "historico__valor-wrap";

  const valor = document.createElement("span");
  valor.className = tipoLancamento === "despesa"
    ? "historico__valor historico__valor--despesa"
    : "historico__valor";
  valor.textContent = (valorEmCentavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const botaoRemover = document.createElement("button");
  botaoRemover.className = "historico__remover";
  botaoRemover.type = "button";
  botaoRemover.setAttribute("aria-label", "Excluir " + (ehDespesa ? "despesa" : "receita"));

  const iconeRemover = document.createElement("img");
  iconeRemover.className = "historico__icone historico__icone--valor";
  iconeRemover.src = "assets/close.svg";
  iconeRemover.alt = "";
  iconeRemover.setAttribute("aria-hidden", "true");
  botaoRemover.append(iconeRemover);

  valorWrap.append(valor, botaoRemover);
  item.append(icone, nome, valorWrap);
  listaHistorico.prepend(item);

  formularioDespesa.reset();
  modalDespesa.close();
});

listaHistorico.addEventListener("click", function (evento) {
  const botao = evento.target.closest(".historico__remover");

  if (!botao) {
    return;
  }

  const item = botao.closest(".historico__item");
  const valorEmCentavos = Number(item.dataset.valor);

  if (item.dataset.tipo === "despesa") {
    totalDespesas -= valorEmCentavos;
    totalDespesasElemento.textContent = (totalDespesas / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  } else {
    totalReceitas -= valorEmCentavos;
    totalReceitasElemento.textContent = (totalReceitas / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  saldoHojeElemento.textContent = ((totalReceitas - totalDespesas) / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  item.remove();
});