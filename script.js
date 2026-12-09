(() => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length === 0) {
    return;
  }

  document.documentElement.classList.add("has-scroll-reveal");

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -32px 0px",
    },
  );

  revealElements.forEach((element) => observer.observe(element));
})();


// Buscar Sinais 

const inputBusca = document.getElementById("Busca");
const itensLista = document.querySelectorAll("#lista li");

inputBusca.addEventListener("input", () => {
  const termo = inputBusca.value.trim().toLowerCase();

  itensLista.forEach((item) => {
    const textoItem = item.textContent.toLowerCase();
    const corresponde = textoItem.includes(termo);

    item.style.display = corresponde ? "" : "none";
  
  });

});


