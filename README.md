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
- Controles personalizados de reprodução, pausa e progresso do vídeo.
- Espaço visual reservado para uma futura integração com a webcam.
- Navegação semântica e textos alternativos nas imagens informativas.

## Estado atual

A aplicação é um protótipo de front-end. O vídeo demonstrativo já pode ser reproduzido e percorrido pela barra de progresso, mas a área da webcam ainda é apenas uma representação visual: o site não solicita acesso à câmera nem analisa os movimentos do usuário.

Os cartões, links e parte dos conteúdos também são provisórios. Consulte [Limitações conhecidas](#limitações-conhecidas) antes de usar o projeto em uma demonstração pública.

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
│   │   └── search.svg
│   └── imagens e logotipos
├── videos/
│   └── acucar-sinal.mp4
├── card.css
├── index.html
├── praticar.css
├── script.js
├── style.css
└── README.md
```

| Caminho | Responsabilidade |
| --- | --- |
| [`index.html`](index.html) | Estrutura e conteúdo da página. |
| [`style.css`](style.css) | Estilos globais, seções informativas, responsividade e animações. |
| [`card.css`](card.css) | Cartões de sinais e campo de busca. |
| [`praticar.css`](praticar.css) | Área de prática, player de vídeo e espaço da webcam. |
| [`script.js`](script.js) | Animações de rolagem, filtro dos cartões e controles do vídeo. |
| [`assets/`](assets/) | Logotipos, fotografias, ilustrações e ícones. |
| [`videos/`](videos/) | Vídeos usados nas demonstrações dos sinais. |

## Executar localmente

Clone o repositório:

```bash
git clone https://github.com/marcelolukas/Aprenda-Ka-apor.git
```

Como `praticar.css` é carregado atualmente pelo caminho absoluto `/Aprenda-Ka-apor/praticar.css`, inicie o servidor na pasta que contém o repositório. Por exemplo, com Python:

```bash
python -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000/Aprenda-Ka-apor/
```

Também é possível usar a extensão **Live Server** do VS Code, desde que a raiz do servidor seja a pasta que contém `Aprenda-Ka-apor`.

## Formatação

O HTML, o CSS, o JavaScript e a documentação podem ser verificados com o Prettier:

```bash
npx prettier --check "**/*.{html,css,js,md}"
```

Para aplicar a formatação automaticamente:

```bash
npx prettier --write "**/*.{html,css,js,md}"
```

## Limitações conhecidas

- Os cartões ainda usam conteúdo e imagens provisórios.
- Os links “Conhecer sinal” ainda apontam para `#`.
- As rotas `/sobre`, `/sinais`, `/praticar` e `/projeto` ainda não existem neste repositório.
- O botão “Entre em Contato” aponta para `#contato`, mas essa seção ainda não foi criada.
- A área da webcam é apenas visual e não captura vídeo.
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
