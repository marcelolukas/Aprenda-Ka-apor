(() => {
  "use strict";

  const TEMPO_CONTROLE_VISIVEL = 1600;
  const players = document.querySelectorAll("[data-player-video]");

  if (players.length === 0) {
    return;
  }

  function inicializarPlayer(player) {
    const video = player.querySelector("[data-video]");
    const botaoControle = player.querySelector("[data-controle-video]");
    const barraProgresso = player.querySelector("[data-progresso-video]");

    if (!video || !botaoControle) {
      return;
    }

    let temporizadorControles;

    function estaReproduzindo() {
      return !video.paused && !video.ended;
    }

    function limparTemporizadorControles() {
      window.clearTimeout(temporizadorControles);
      temporizadorControles = undefined;
    }

    function ocultarControles() {
      limparTemporizadorControles();
      player.classList.remove("controles-visiveis");
    }

    function mostrarControlesTemporariamente() {
      if (!estaReproduzindo()) {
        return;
      }

      player.classList.add("controles-visiveis");
      limparTemporizadorControles();
      temporizadorControles = window.setTimeout(
        ocultarControles,
        TEMPO_CONTROLE_VISIVEL,
      );
    }

    // O estado do elemento <video> é a única fonte de verdade do controle.
    function atualizarInterface() {
      const reproduzindo = estaReproduzindo();

      botaoControle.setAttribute(
        "aria-label",
        reproduzindo ? "Pausar vídeo" : "Reproduzir vídeo",
      );
      player.classList.toggle("esta-reproduzindo", reproduzindo);

      if (!reproduzindo) {
        ocultarControles();
      }
    }

    function alternarReproducao() {
      if (estaReproduzindo()) {
        video.pause();
        return;
      }

      const tentativaReproducao = video.play();
      if (tentativaReproducao instanceof Promise) {
        tentativaReproducao.catch(atualizarInterface);
      }
    }

    function formatarTempo(segundos) {
      if (!Number.isFinite(segundos)) {
        return "0:00";
      }

      const minutos = Math.floor(segundos / 60);
      const segundosRestantes = Math.floor(segundos % 60)
        .toString()
        .padStart(2, "0");

      return `${minutos}:${segundosRestantes}`;
    }

    function atualizarBarraProgresso() {
      if (!barraProgresso || !Number.isFinite(video.duration)) {
        return;
      }

      const percentual =
        video.duration > 0 ? (video.currentTime / video.duration) * 100 : 0;
      barraProgresso.value = percentual;
      barraProgresso.setAttribute(
        "aria-valuetext",
        `${formatarTempo(video.currentTime)} de ${formatarTempo(video.duration)}`,
      );
    }

    function alterarTempoPelaBarra() {
      if (!barraProgresso || !Number.isFinite(video.duration)) {
        return;
      }

      const percentual = Number.parseFloat(barraProgresso.value);
      video.currentTime = (percentual / 100) * video.duration;
    }

    botaoControle.addEventListener("click", alternarReproducao);
    video.addEventListener("click", alternarReproducao);
    video.addEventListener("play", () => {
      atualizarInterface();
      ocultarControles();
    });
    video.addEventListener("pause", atualizarInterface);
    video.addEventListener("ended", atualizarInterface);
    player.addEventListener("pointerenter", mostrarControlesTemporariamente);
    player.addEventListener("pointermove", mostrarControlesTemporariamente);
    player.addEventListener("pointerleave", ocultarControles);

    if (barraProgresso) {
      video.addEventListener("durationchange", atualizarBarraProgresso);
      video.addEventListener("timeupdate", atualizarBarraProgresso);
      barraProgresso.addEventListener("input", alterarTempoPelaBarra);
    }

    atualizarInterface();
    atualizarBarraProgresso();
  }

  players.forEach(inicializarPlayer);
})();
