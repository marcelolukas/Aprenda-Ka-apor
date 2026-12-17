(() => {
  "use strict";

  const prefereMovimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefereMovimentoReduzido || !("IntersectionObserver" in window)) {
    return;
  }

  const elementosRevelados = document.querySelectorAll(".reveal");
  if (elementosRevelados.length === 0) {
    return;
  }

  document.documentElement.classList.add("has-scroll-reveal");

  const observador = new IntersectionObserver(
    (entradas, observadorAtual) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) {
          return;
        }

        entrada.target.classList.add("is-visible");
        observadorAtual.unobserve(entrada.target);
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -32px 0px",
    },
  );

  elementosRevelados.forEach((elemento) => observador.observe(elemento));
})();
