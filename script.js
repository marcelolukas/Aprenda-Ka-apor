// ANIMAÇÃO DOS ELEMENTOS DURANTE A ROLAGEM
// A função é executada imediatamente e mantém suas variáveis fora do escopo global.
(() => {
  // Verifica se o usuário prefere reduzir animações no sistema operacional.
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // Não cria a animação se ela puder prejudicar a acessibilidade ou se o
  // navegador não oferecer suporte ao IntersectionObserver.
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  // Seleciona todos os elementos que devem aparecer ao entrar na tela.
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length === 0) {
    return;
  }

  // Esta classe informa ao CSS que o JavaScript de animação está disponível.
  document.documentElement.classList.add("has-scroll-reveal");

  // O observador é chamado sempre que um elemento observado entra ou sai
  // da área visível da página.
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Exibe o elemento e para de observá-lo, pois a animação ocorre uma vez.
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      // Dispara quando pelo menos 10% do elemento estiver visível.
      threshold: 0.1,
      // Desloca 32 px para cima o limite inferior usado na detecção.
      rootMargin: "0px 0px -32px 0px",
    },
  );

  // Começa a observar cada elemento encontrado.
  revealElements.forEach((element) => observer.observe(element));
})();

// FILTRO DE BUSCA DOS SINAIS

const inputBusca = document.getElementById("Busca");
const itensLista = document.querySelectorAll("#lista li");

// O evento "input" acontece sempre que o conteúdo do campo é alterado.
inputBusca.addEventListener("input", () => {
  // Remove espaços extras e ignora diferenças entre maiúsculas e minúsculas.
  const termo = inputBusca.value.trim().toLowerCase();

  itensLista.forEach((item) => {
    const textoItem = item.textContent.toLowerCase();
    const corresponde = textoItem.includes(termo);

    // Mostra o item correspondente e esconde os demais.
    item.style.display = corresponde ? "" : "none";
  });
});

// CONTROLE DE REPRODUÇÃO DO VÍDEO
// Outro bloco isolado evita conflitos entre estas variáveis e as demais.
(() => {
  // Guarda referências aos elementos do player que serão manipulados.
  const player = document.querySelector(".player");
  const video = document.getElementById("video-sinal");
  const btnPlay = document.getElementById("btnPlay");
  const iconePlay = document.getElementById("iconePlay");
  const iconePause = document.getElementById("iconePause");

  // Encerra o bloco com segurança caso algum elemento não exista no HTML.
  if (!player || !video || !btnPlay || !iconePlay || !iconePause) {
    return;
  }

  // Mantém o botão e seus ícones de acordo com o estado atual do vídeo.
  function atualizarBotao() {
    const estaTocando = !video.paused && !video.ended;

    // A propriedade "hidden" esconde o ícone que não deve aparecer.
    iconePlay.hidden = estaTocando;
    iconePause.hidden = !estaTocando;

    // O aria-label informa a ação do botão aos leitores de tela.
    btnPlay.setAttribute(
      "aria-label",
      estaTocando ? "Pausar vídeo" : "Reproduzir vídeo",
    );

    // O CSS usa a classe "tocando" para mudar a aparência do player.
    player.classList.toggle("tocando", estaTocando);
  }

  // Reproduz o vídeo quando ele está parado ou o pausa quando está tocando.
  function alternarReproducao() {
    if (video.paused || video.ended) {
      // play() retorna uma Promise. Se o navegador bloquear a reprodução,
      // o catch restaura o botão para o estado correto.
      video.play().catch(atualizarBotao);
      return;
    }
    video.addEventListener("play", () => {
      iconePlay.hidden = true; // esconde Play
      iconePause.hidden = true; // esconde Pause enquanto toca
    });

    video.addEventListener("pause", () => {
      iconePlay.hidden = true; // mantém Play escondido
      iconePause.hidden = false; // mostra Pause ao pausar
    });
    video.pause();
  }

  // Permite controlar a reprodução pelo botão e também clicando no vídeo.
  btnPlay.addEventListener("click", alternarReproducao);
  video.addEventListener("click", alternarReproducao);

  // Atualiza a interface quando o próprio elemento de vídeo muda de estado.
  video.addEventListener("play", atualizarBotao);
  video.addEventListener("pause", atualizarBotao);
  video.addEventListener("ended", atualizarBotao);

  // Define os ícones e o texto corretos assim que a página é carregada.
  atualizarBotao();

  const progress = document.querySelector("#progress");

  if (progress) {
    video.addEventListener("timeupdate", () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        progress.value = (video.currentTime / video.duration) * 100;
      }
    });

    progress.addEventListener("input", () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = (progress.value / 100) * video.duration;
      }
    });
  }
})();
