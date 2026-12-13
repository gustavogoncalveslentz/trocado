const botaoDespesa = document.querySelector(".acoes__botao--despesa");
const botaoReceita = document.querySelector(".acoes__botao--receita");
const botaoGuardar = document.querySelector("#abrir-guardar");
const acoesSaldo = document.querySelector(".acoes");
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
const botaoFotoPerfil = document.querySelector("#foto-perfil-botao");
const uploadFotoPerfil = document.querySelector("#foto-perfil-upload");
const fotoPerfil = document.querySelector("#foto-perfil");
const botaoConfiguracoes = document.querySelector("#abrir-configuracoes");
const menuConfiguracoes = document.querySelector("#configuracoes-menu");
const fecharConfiguracoes = document.querySelector("#fechar-configuracoes");
const botaoAbrirMeta = document.querySelector("#abrir-meta");
const modalMeta = document.querySelector("#meta-modal");
const fecharMeta = document.querySelector("#fechar-meta");
const formularioMeta = document.querySelector("#meta-form");
const campoMeta = document.querySelector("#meta-valor");
const painelDinheiroGuardado = document.querySelector("#painel-dinheiro-guardado");
const totalDinheiroGuardadoElemento = document.querySelector("#dinheiro-guardado-total");
const metaDinheiroGuardadoElemento = document.querySelector("#dinheiro-guardado-meta");
const progressoDinheiroGuardado = document.querySelector("#dinheiro-guardado-progresso");
let totalDespesas = 0;
let totalReceitas = 0;
let totalDinheiroGuardado = 0;
let metaDinheiroGuardado = 0;
let tipoLancamento = "despesa";
let urlFotoPerfil;

botaoFotoPerfil.addEventListener("click", function () {
  uploadFotoPerfil.click();
});

uploadFotoPerfil.addEventListener("change", function () {
  const arquivo = uploadFotoPerfil.files[0];

  if (!arquivo || !arquivo.type.startsWith("image/")) {
    return;
  }

  if (urlFotoPerfil) {
    URL.revokeObjectURL(urlFotoPerfil);
  }

  urlFotoPerfil = URL.createObjectURL(arquivo);
  fotoPerfil.src = urlFotoPerfil;
});

botaoConfiguracoes.addEventListener("click", function () {
  menuConfiguracoes.showModal();
});

botaoAbrirMeta.addEventListener("click", function () {
  menuConfiguracoes.close();
  campoMeta.value = metaDinheiroGuardado
    ? (metaDinheiroGuardado / 100).toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
    : "";
  modalMeta.showModal();
});

fecharConfiguracoes.addEventListener("click", function () {
  menuConfiguracoes.close();
});

fecharMeta.addEventListener("click", function () {
  modalMeta.close();
});

campoMeta.addEventListener("input", function () {
  formatarCampoMonetario(campoMeta);
  campoMeta.setCustomValidity("");
});

formularioMeta.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const valorMeta = Number(campoMeta.value.replace(/\D/g, ""));

  if (valorMeta <= 0) {
    campoMeta.setCustomValidity("Informe uma meta maior que zero.");
    campoMeta.reportValidity();
    return;
  }

  metaDinheiroGuardado = valorMeta;
  botaoGuardar.hidden = false;
  acoesSaldo.classList.add("acoes--meta-ativa");
  atualizarPainelDinheiroGuardado();
  modalMeta.close();
});

menuConfiguracoes.addEventListener("click", function (evento) {
  if (evento.target === menuConfiguracoes) {
    menuConfiguracoes.close();
  }
});

botaoDespesa.addEventListener("click", function () {
  abrirTela("despesa");
});

botaoReceita.addEventListener("click", function () {
  abrirTela("receita");
});

botaoGuardar.addEventListener("click", function () {
  abrirTela("guardar");
});

function abrirTela(tipo) {
  tipoLancamento = tipo;
  const ehGuardar = tipo === "guardar";
  const nomeTipo = tipo === "despesa" ? "despesa" : tipo === "receita" ? "receita" : "guardar";

  rotuloValor.textContent = ehGuardar ? "Valor a guardar" : "Valor da " + nomeTipo;
  rotuloNome.textContent = "Nome da " + nomeTipo;
  rotuloNome.parentElement.hidden = ehGuardar;
  campoNome.required = !ehGuardar;
  botaoAdicionar.textContent = ehGuardar ? "Guardar dinheiro" : "Adicionar " + nomeTipo;
  botaoAdicionar.className = ehGuardar
    ? "acoes__botao acoes__botao--guardar"
    : "acoes__botao acoes__botao--" + nomeTipo + "-form";
  dataDespesa.textContent = new Date().toLocaleDateString("pt-BR");
  modalDespesa.showModal();
}

fecharDespesa.addEventListener("click", function () {
  modalDespesa.close();
});

campoValor.addEventListener("input", function () {
  formatarCampoMonetario(campoValor);
});

formularioDespesa.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const valorEmCentavos = Number(campoValor.value.replace(/\D/g, ""));
  const ehDespesa = tipoLancamento === "despesa";

  if (tipoLancamento === "guardar") {
    totalDinheiroGuardado += valorEmCentavos;
    atualizarPainelDinheiroGuardado();
  } else if (ehDespesa) {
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

  saldoHojeElemento.textContent = ((totalReceitas - totalDespesas - totalDinheiroGuardado) / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const item = document.createElement("div");
  item.dataset.valor = valorEmCentavos;
  item.dataset.tipo = tipoLancamento;
  item.className = tipoLancamento === "despesa"
    ? "historico__item historico__item--carro"
    : tipoLancamento === "guardar"
      ? "historico__item historico__item--guardado"
      : "historico__item historico__item--deposito";

  const icone = document.createElement("img");
  icone.className = "historico__icone";
  icone.src = tipoLancamento === "despesa"
    ? "assets/despesa.svg"
    : tipoLancamento === "guardar"
      ? "assets/pig.svg"
      : "assets/payment.svg";
  icone.alt = "";

  const nome = document.createElement("span");
  nome.className = tipoLancamento === "despesa"
    ? "historico__descricao historico__descricao--despesa"
    : "historico__descricao";
  nome.textContent = tipoLancamento === "guardar" ? "Dinheiro guardado" : campoNome.value;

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
  const tipoParaExcluir = tipoLancamento === "guardar" ? "dinheiro guardado" : ehDespesa ? "despesa" : "receita";
  botaoRemover.setAttribute("aria-label", "Excluir " + tipoParaExcluir);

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
  } else if (item.dataset.tipo === "receita") {
    totalReceitas -= valorEmCentavos;
    totalReceitasElemento.textContent = (totalReceitas / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  } else {
    totalDinheiroGuardado -= valorEmCentavos;
    atualizarPainelDinheiroGuardado();
  }

  saldoHojeElemento.textContent = ((totalReceitas - totalDespesas - totalDinheiroGuardado) / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  item.remove();
});

function formatarCampoMonetario(campo) {
  const centavos = campo.value.replace(/\D/g, "");
  campo.value = (Number(centavos) / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function atualizarPainelDinheiroGuardado() {
  totalDinheiroGuardadoElemento.textContent = (totalDinheiroGuardado / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  metaDinheiroGuardadoElemento.textContent = "Meta: " + (metaDinheiroGuardado / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  progressoDinheiroGuardado.value = Math.min(totalDinheiroGuardado / metaDinheiroGuardado * 100, 100);
  painelDinheiroGuardado.hidden = totalDinheiroGuardado === 0;
}