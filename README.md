# Aprende Ka’apor

![Logotipo do projeto Aprende Ka’apor](assets/logo-aprende-kaapor-deitada.png)

Protótipo de uma plataforma educacional dedicada à apresentação do povo Ka’apor e de sua língua de sinais. O projeto aproxima tecnologia, educação e valorização cultural por meio de conteúdo informativo, cartões de sinais e uma experiência inicial de prática.

> [!IMPORTANT]
> Este projeto está em desenvolvimento. Os sinais, textos e materiais visuais ainda precisam passar por documentação, revisão e validação antes de uma publicação definitiva.

O projeto é realizado pelo **NEABI Tia Ciata da Universidade Tecnológica Federal do Paraná (UTFPR), campus Cornélio Procópio**.

## Funcionalidades

- Página inicial responsiva com apresentação do projeto e do povo Ka’apor.
- Seções sobre história, cultura, conhecimentos tradicionais e língua de sinais.
- Cartões experimentais para explorar sinais.
- Busca que filtra os cartões pelo conteúdo visível.
- Animações de entrada durante a rolagem, com suporte à preferência por movimento reduzido.
- Área de prática com vídeo demonstrativo do sinal de “açúcar”.
- Controles compactos de reprodução, pausa e progresso do vídeo, com exibição
  temporária durante a reprodução.
- Reprodução e pausa tanto pelo botão central quanto pelo clique direto no vídeo.
- Interface experimental para uma futura integração com a webcam.
- Navegação semântica e textos alternativos nas imagens informativas.

## Estado atual

A aplicação é um protótipo de front-end. O vídeo demonstrativo já pode ser reproduzido e percorrido pela barra de progresso. A integração com a webcam ainda está em desenvolvimento e não reconhece nem avalia os movimentos do usuário.

Os cartões, links e parte dos conteúdos também são provisórios. Consulte [Limitações conhecidas](#limitações-conhecidas) antes de usar o projeto em uma demonstração pública.

## Comportamento do player

- Com o vídeo pausado, o botão central mostra o ícone **Play**.
- Ao iniciar a reprodução, o controle desaparece suavemente, mesmo que o ponteiro permaneça sobre o player.
- Durante a reprodução, entrar ou movimentar o ponteiro sobre o player mostra o ícone **Pause** temporariamente.
- Após 1,6 segundo sem interação, o controle volta a desaparecer.
- Clicar no vídeo ou no botão central alterna entre reprodução e pausa.
- A barra inferior permite acompanhar e alterar a posição do vídeo.
- O rótulo acessível do controle e o texto de valor da barra são atualizados conforme o estado e o tempo do vídeo.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- API `IntersectionObserver`
- Elemento HTML `<video>`

Não há framework, backend, banco de dados, etapa de compilação ou gerenciador de pacotes.

## Estrutura do projeto

```text
Aprenda-Ka-apor/
├── assets/
│   ├── icons/
│   │   ├── search.svg
│   │   └── webcam.png
│   └── imagens e logotipos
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
│   ├── player-video.js
│   └── web-cam.js
├── videos/
│   └── acucar-sinal.mp4
├── index.html
└── README.md
```

| Caminho                                              | Responsabilidade                                                     |
| ---------------------------------------------------- | -------------------------------------------------------------------- |
| [`index.html`](index.html)                           | Estrutura e conteúdo da página.                                      |
| [`css/estilos.css`](css/estilos.css)                 | Ponto de entrada e ordem explícita dos estilos.                      |
| [`css/base/`](css/base/)                             | Variáveis de cores e tipografia, normalização e estrutura global.    |
| [`css/componentes/`](css/componentes/)               | Cabeçalho, cartões, player e animações reutilizáveis.                |
| [`css/paginas/`](css/paginas/)                       | Composição visual das seções da página inicial e da área de prática. |
| [`js/animacoes-rolagem.js`](js/animacoes-rolagem.js) | Animações de entrada durante a rolagem.                              |
| [`js/busca-sinais.js`](js/busca-sinais.js)           | Filtro dos cartões de sinais.                                        |
| [`js/player-video.js`](js/player-video.js)           | Reprodução, pausa, controles temporários e barra de progresso.       |
| [`js/web-cam.js`](js/web-cam.js)                     | Integração experimental com a câmera do dispositivo.                 |
| [`assets/`](assets/)                                 | Logotipos, fotografias, ilustrações e ícones.                        |
| [`videos/`](videos/)                                 | Vídeos usados nas demonstrações dos sinais.                          |

## Organização do código

O arquivo [`css/estilos.css`](css/estilos.css) é o único ponto de entrada dos estilos. Seus imports seguem do escopo mais amplo para o mais específico: variáveis, base global, componentes e estilos de página. Essa ordem reduz conflitos de especificidade e mantém cores e tipografia centralizadas.

As funcionalidades principais estão separadas por responsabilidade. Os módulos de animação, busca e player usam escopo isolado e só prosseguem quando encontram os elementos necessários na página. O estado nativo do elemento `<video>` é a fonte de verdade do player, evitando controles dessincronizados e registros duplicados de eventos.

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
- sintaxe dos arquivos JavaScript com Node.js;
- formatação de HTML, CSS, JavaScript e Markdown com Prettier.

A integração experimental com a webcam não faz parte das funcionalidades validadas nesta etapa.

## Limitações conhecidas

- Os cartões ainda usam conteúdo e imagens provisórios.
- Os links “Conhecer sinal” ainda apontam para `#`.
- As rotas `/sobre`, `/sinais`, `/praticar` e `/projeto` ainda não existem neste repositório.
- O botão “Entre em Contato” aponta para `#contato`, mas essa seção ainda não foi criada.
- A integração com a webcam está incompleta e ainda não oferece uma experiência confiável de ativação, visualização e desativação da câmera.
- A prática ainda não reconhece nem avalia os sinais feitos pelo usuário.
- Não há backend, cadastro de usuários ou banco de dados.

## Próximos passos

- Validar os sinais e materiais com as pessoas e instituições responsáveis.
- Substituir textos, cartões e imagens provisórios por conteúdo documentado.
- Implementar as páginas ou seções indicadas pela navegação.
- Integrar a webcam com consentimento explícito e tratamento adequado de privacidade.
- Desenvolver uma experiência de prática acessível, com instruções e feedback.
- Revisar acessibilidade, responsividade e compatibilidade entre navegadores.

## Créditos e referências

- Vídeo do sinal de “açúcar”: [Projeto Lucinda](https://projetolucinda.com.br/lexico/).
- Imagem destacada creditada na página a Greenpeace / Lunae Parracho.
- Referência introdutória: [Universidade Federal do Pará — Linguagem e cultura Ka’apor](https://radio.ufpa.br/index.php/universidade-multicampi/linguagem-e-cultura-kaapor/).
