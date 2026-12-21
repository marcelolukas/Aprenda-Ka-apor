# Aprende Ka’apor

![Logotipo do projeto Aprende Ka’apor](assets/logo-aprende-kaapor-deitada.png)

Protótipo de uma plataforma educacional dedicada à apresentação do povo Ka’apor e de sua língua de sinais. O projeto aproxima tecnologia, educação e valorização cultural por meio de conteúdo informativo, cartões de sinais e uma experiência inicial de prática.

> [!IMPORTANT]
> Este projeto está em desenvolvimento. Os sinais, textos e materiais visuais ainda precisam passar por documentação, revisão e validação antes de uma publicação definitiva.

O projeto é realizado pelo **NEABI Tia Ciata da Universidade Tecnológica Federal do Paraná (UTFPR), campus Cornélio Procópio**.

## Funcionalidades

- Página inicial responsiva com apresentação do projeto e do povo Ka’apor.
- Seções sobre história, cultura, conhecimentos tradicionais e língua de sinais.
- Cartões experimentais com vídeos locais dos sinais, reprodução automática
  sem áudio, repetição contínua e controles nativos do navegador.
- Acervo local inicial com 17 vídeos de sinais para expansão dos cartões.
- Busca que filtra os cartões pelo conteúdo visível.
- Animações de entrada durante a rolagem, com suporte à preferência por movimento reduzido.
- Área de prática com vídeo demonstrativo do sinal de “açúcar”.
- Controles compactos de reprodução, pausa e progresso do vídeo, com exibição
  temporária durante a reprodução.
- Reprodução e pausa tanto pelo botão central quanto pelo clique direto no vídeo.
- Ativação e encerramento da webcam com consentimento do usuário.
- Detecção em tempo real de landmarks do rosto, corpo e mãos com MediaPipe
  Holistic Landmarker.
- Canvas sobreposto à webcam para visualizar os pontos e suas conexões.
- Navegação semântica e textos alternativos nas imagens informativas.

## Estado atual

A aplicação é um protótipo de front-end. Os primeiros cartões já reproduzem
vídeos locais, e o vídeo demonstrativo da área de prática pode ser reproduzido e
percorrido pela barra de progresso. A webcam pode ser ativada para detectar e
desenhar pontos do rosto, corpo e mãos em tempo real. A detecção identifica
posições, mas ainda não classifica nem avalia qual sinal está sendo realizado
pelo usuário.

O acervo contém 17 vídeos, mas somente os vídeos de “açúcar” e “bom” estão
associados a cartões nesta versão. Os títulos, descrições, links e associações
entre sinais e cartões ainda são provisórios. Consulte
[Limitações conhecidas](#limitações-conhecidas) antes de usar o projeto em uma
demonstração pública.

## Vídeos dos cartões

- Os vídeos começam automaticamente, sem áudio, e são repetidos continuamente.
- Os controles nativos permitem reproduzir, pausar, ajustar o volume, percorrer
  o vídeo e entrar em tela cheia, conforme o suporte do navegador.
- O arquivo [`css/componentes/cartoes-sinais.css`](css/componentes/cartoes-sinais.css)
  dimensiona os vídeos para ocupar a largura disponível no card.
- Os demais arquivos disponíveis em [`videos/`](videos/) formam um acervo
  inicial para a expansão futura da lista de sinais.

## Comportamento do player

- Com o vídeo pausado, o botão central mostra o ícone **Play**.
- Ao iniciar a reprodução, o controle desaparece suavemente, mesmo que o ponteiro permaneça sobre o player.
- Durante a reprodução, entrar ou movimentar o ponteiro sobre o player mostra o ícone **Pause** temporariamente.
- Após 1,6 segundo sem interação, o controle volta a desaparecer.
- Clicar no vídeo ou no botão central alterna entre reprodução e pausa.
- A barra inferior permite acompanhar e alterar a posição do vídeo.
- O rótulo acessível do controle e o texto de valor da barra são atualizados conforme o estado e o tempo do vídeo.

## Comportamento da webcam e da detecção

- Ao selecionar **Ativar câmera**, o modelo do MediaPipe é carregado e o
  navegador solicita permissão para acessar a webcam.
- Depois que o vídeo começa, um canvas com a mesma resolução é posicionado sobre
  a imagem da câmera.
- O MediaPipe Holistic Landmarker detecta landmarks do rosto, da pose corporal e
  das mãos esquerda e direita.
- `requestAnimationFrame()` mantém o processamento contínuo, enquanto a
  comparação de `video.currentTime` impede que o mesmo frame seja analisado mais
  de uma vez.
- O botão **Fechar câmera** cancela a animação, interrompe todas as faixas do
  `MediaStream`, limpa o canvas e libera o dispositivo.
- O mesmo encerramento ocorre ao sair ou recarregar a página.

As imagens da câmera são processadas localmente no navegador. O projeto não
grava nem envia os frames para um servidor. A biblioteca, os arquivos WebAssembly
e o modelo de detecção são carregados de serviços externos do MediaPipe.

### Propriedades retornadas pela detecção

| Propriedade               | Responsabilidade                     |
| ------------------------- | ------------------------------------ |
| `faceBlendshapes`         | Informações sobre expressões faciais |
| `faceLandmarks`           | Coordenadas dos pontos do rosto      |
| `poseLandmarks`           | Coordenadas dos pontos corporais     |
| `poseWorldLandmarks`      | Coordenadas corporais em espaço 3D   |
| `leftHandLandmarks`       | Coordenadas da mão esquerda          |
| `rightHandLandmarks`      | Coordenadas da mão direita           |
| `leftHandWorldLandmarks`  | Coordenadas 3D da mão esquerda       |
| `rightHandWorldLandmarks` | Coordenadas 3D da mão direita        |

![Mapeamento dos 21 pontos de referência detectados nas mãos pelo MediaPipe](assets/hand-landmarks.png)

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- API `IntersectionObserver`
- API `MediaDevices.getUserMedia()`
- API Canvas 2D
- `requestAnimationFrame()`
- MediaPipe Tasks Vision — Holistic Landmarker
- Elemento HTML `<video>`

Não há framework, backend, banco de dados, etapa de compilação ou gerenciador de
pacotes. O MediaPipe é importado como módulo JavaScript por CDN.

## Estrutura do projeto

```text
Aprenda-Ka-apor/
├── assets/
│   ├── icons/
│   │   ├── search.svg
│   │   └── webcam.png
│   ├── hand-landmarks.png
│   └── demais imagens e logotipos
├── css/
│   ├── base/
│   │   ├── global.css
│   │   └── variaveis.css
│   ├── componentes/
│   │   ├── animacoes.css
│   │   ├── cabecalho.css
│   │   ├── cartoes-sinais.css
│   │   └── player-video.css
│   ├── paginas/
│   │   ├── inicio.css
│   │   └── pratica.css
│   └── estilos.css
├── js/
│   ├── animacoes-rolagem.js
│   ├── busca-sinais.js
│   ├── holistic.js
│   ├── player-video.js
│   ├── reconhecimento-sinais.js
│   └── web-cam.js
├── videos/
│   ├── acucar-sinal.mp4
│   └── demais vídeos de sinais Ka’apor
├── index.html
└── README.md
```

| Caminho                                                      | Responsabilidade                                                     |
| ------------------------------------------------------------ | -------------------------------------------------------------------- |
| [`index.html`](index.html)                                   | Estrutura e conteúdo da página.                                      |
| [`css/estilos.css`](css/estilos.css)                         | Ponto de entrada e ordem explícita dos estilos.                      |
| [`css/base/`](css/base/)                                     | Variáveis de cores e tipografia, normalização e estrutura global.    |
| [`css/componentes/`](css/componentes/)                       | Cabeçalho, cartões, player e animações reutilizáveis.                |
| [`css/paginas/`](css/paginas/)                               | Composição visual das seções da página inicial e da área de prática. |
| [`js/animacoes-rolagem.js`](js/animacoes-rolagem.js)         | Animações de entrada durante a rolagem.                              |
| [`js/busca-sinais.js`](js/busca-sinais.js)                   | Filtro dos cartões de sinais.                                        |
| [`js/holistic.js`](js/holistic.js)                           | Inicialização e disponibilização do MediaPipe Holistic Landmarker.   |
| [`js/player-video.js`](js/player-video.js)                   | Reprodução, pausa, controles temporários e barra de progresso.       |
| [`js/reconhecimento-sinais.js`](js/reconhecimento-sinais.js) | Arquivo reservado para a futura classificação dos sinais.            |
| [`js/web-cam.js`](js/web-cam.js)                             | Webcam, ciclo de detecção e desenho dos landmarks no canvas.         |
| [`assets/`](assets/)                                         | Logotipos, fotografias, ilustrações e ícones.                        |
| [`videos/`](videos/)                                         | Vídeos usados nas demonstrações dos sinais.                          |

## Organização do código

O arquivo [`css/estilos.css`](css/estilos.css) é o único ponto de entrada dos estilos. Seus imports seguem do escopo mais amplo para o mais específico: variáveis, base global, componentes e estilos de página. Essa ordem reduz conflitos de especificidade e mantém cores e tipografia centralizadas.

As funcionalidades principais estão separadas por responsabilidade. Os módulos
de animação, busca e player usam escopo isolado. Os vídeos dos cartões usam os
controles nativos do navegador, enquanto o vídeo da área de prática possui uma
interface personalizada. Nessa interface, o estado nativo do elemento `<video>`
é a fonte de verdade, evitando controles dessincronizados e registros duplicados
de eventos.

Na prática com webcam, [`js/holistic.js`](js/holistic.js) cria e reutiliza uma
única instância do detector. [`js/web-cam.js`](js/web-cam.js) gerencia a
permissão, o `MediaStream`, o ciclo de frames e o canvas. Essa separação evita o
download repetido do modelo e centraliza a liberação da câmera e da animação.

## Executar localmente

Clone o repositório:

```bash
git clone https://github.com/marcelolukas/Aprenda-Ka-apor.git
```

Entre na pasta do repositório e inicie um servidor estático. Por exemplo, com
Python:

```bash
cd Aprenda-Ka-apor
python -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000/
```

Também é possível usar a extensão **Live Server** do VS Code. Todos os caminhos
internos são relativos à raiz do projeto e funcionam tanto localmente quanto no
GitHub Pages.

Para utilizar a detecção, é necessário:

- permitir o acesso à câmera quando solicitado pelo navegador;
- executar a página em `localhost` ou HTTPS, pois a API de câmera exige um
  contexto seguro;
- manter conexão com a internet durante o carregamento inicial do MediaPipe, dos
  arquivos WebAssembly e do modelo Holistic Landmarker.

## Formatação

O HTML, o CSS, o JavaScript e a documentação podem ser verificados com o Prettier:

```bash
npx prettier --check "**/*.{html,css,js,md}"
```

Para aplicar a formatação automaticamente:

```bash
npx prettier --write "**/*.{html,css,js,md}"
```

## Verificações realizadas

Durante a refatoração, foram verificados:

- carregamento da página em navegador baseado em Chromium, nos tamanhos desktop e móvel;
- estados de Play e Pause, ocultação temporizada e clique direto no vídeo;
- atualização e navegação pela barra de progresso;
- filtro dos cartões pelo campo de busca;
- animações de rolagem e comportamento com movimento reduzido;
- carregamento dos módulos do MediaPipe em navegador baseado em Chromium;
- ativação e encerramento do fluxo de câmera;
- execução contínua e cancelamento do ciclo de detecção;
- dimensionamento e desenho de landmarks no canvas com uma fonte de vídeo de
  teste;
- sintaxe dos arquivos JavaScript com Node.js;
- formatação de HTML, CSS, JavaScript e Markdown com Prettier.

Ainda é recomendada uma validação adicional em diferentes câmeras, navegadores e
dispositivos móveis.

## Limitações conhecidas

- Os títulos, descrições e associações dos vídeos nos cartões ainda são
  provisórios.
- A origem, a autorização de uso e a validação cultural dos novos vídeos ainda
  precisam ser documentadas antes de uma publicação definitiva.
- Os links “Conhecer sinal” ainda apontam para `#`.
- As rotas `/sobre`, `/sinais`, `/praticar` e `/projeto` ainda não existem neste repositório.
- O botão “Entre em Contato” aponta para `#contato`, mas essa seção ainda não foi criada.
- A detecção fornece apenas coordenadas e conexões de landmarks; a prática ainda
  não reconhece, classifica nem avalia os sinais feitos pelo usuário.
- O funcionamento da detecção depende do carregamento externo do MediaPipe e do
  modelo Holistic Landmarker.
- Desempenho e precisão variam conforme dispositivo, câmera, iluminação,
  enquadramento e navegador.
- Não há backend, cadastro de usuários ou banco de dados.

## Próximos passos

- Validar os sinais e materiais com as pessoas e instituições responsáveis.
- Substituir textos e associações provisórias dos cartões por conteúdo
  documentado.
- Integrar ao catálogo os demais vídeos já disponíveis no diretório `videos/`.
- Implementar as páginas ou seções indicadas pela navegação.
- Adicionar estados visuais de carregamento, erro e disponibilidade do detector.
- Desenvolver a classificação dos sinais a partir das sequências de landmarks.
- Desenvolver uma experiência de prática acessível, com instruções e feedback.
- Revisar acessibilidade, responsividade e compatibilidade entre navegadores.

## Créditos e referências

- Vídeo do sinal de “açúcar”: [Projeto Lucinda](https://projetolucinda.com.br/lexico/).
- Imagem destacada creditada na página a Greenpeace / Lunae Parracho.
- Referência introdutória: [Universidade Federal do Pará — Linguagem e cultura Ka’apor](https://radio.ufpa.br/index.php/universidade-multicampi/linguagem-e-cultura-kaapor/).
