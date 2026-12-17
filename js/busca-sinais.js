(() => {
  "use strict";

  const campoBusca = document.querySelector("[data-busca-sinais]");
  const listaSinais = document.querySelector("[data-lista-sinais]");

  if (!campoBusca || !listaSinais) {
    return;
  }

  const itensSinais = listaSinais.querySelectorAll("li");

  function normalizarTexto(texto) {
    return texto.trim().toLocaleLowerCase("pt-BR");
  }

  function filtrarSinais() {
    const termoBuscado = normalizarTexto(campoBusca.value);

    itensSinais.forEach((item) => {
      const correspondeAoTermo = normalizarTexto(item.textContent).includes(
        termoBuscado,
      );

      item.hidden = !correspondeAoTermo;
    });
  }

  campoBusca.addEventListener("input", filtrarSinais);
})();
