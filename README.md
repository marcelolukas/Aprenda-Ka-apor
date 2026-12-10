# Aprende Ka’apor

Protótipo de uma plataforma educacional dedicada à apresentação do povo Ka’apor e de sua língua de sinais. O projeto aproxima tecnologia, educação e valorização cultural por meio de conteúdo informativo, cartões de sinais e uma experiência inicial de prática.

> **Status:** projeto em desenvolvimento. Os sinais, textos descritivos e materiais visuais ainda devem passar por documentação e validação antes de uma publicação definitiva.

## Sobre o projeto

A página apresenta informações introdutórias sobre o povo Ka’apor, sua história, seus conhecimentos tradicionais e sua língua de sinais. O site também contém uma área experimental para explorar sinais e uma seção inicial dedicada à prática.

O projeto é realizado pelo **NEABI Tia Ciata da Universidade Tecnológica Federal do Paraná (UTFPR), campus Cornélio Procópio**.

## Funcionalidades atuais

- Página inicial responsiva com apresentação do projeto.
- Seções informativas sobre o povo e a língua de sinais Ka’apor.
- Cartões experimentais para apresentação dos sinais.
- Campo de busca que filtra os cartões pelo conteúdo visível.
- Animações de revelação durante a rolagem da página.
- Respeito à preferência do sistema por movimento reduzido.
- Seção introdutória “Que tal praticar?”.
- Navegação semântica e textos alternativos nas imagens informativas.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- `IntersectionObserver` para as animações de rolagem

O projeto é estático e não utiliza framework, etapa de compilação ou gerenciador de pacotes.

## Estrutura do projeto

```text
Aprenda-Ka-apor/
├── assets/
│   ├── icons/
│   │   └── search.svg
│   └── imagens e logotipos
├── card.css
├── index.html
├── praticar.css
├── script.js
├── style.css
└── README.md
```

| Arquivo ou pasta               | Descrição                                      |
| ------------------------------ | ---------------------------------------------- |
| [`index.html`](index.html)     | Estrutura e conteúdo da página inicial.        |
| [`style.css`](style.css)       | Estilos gerais, layout responsivo e animações. |
| [`card.css`](card.css)         | Estilos dos cartões e do campo de busca.       |
| [`praticar.css`](praticar.css) | Estilos da seção de prática.                   |
| [`script.js`](script.js)       | Animações de rolagem e filtro dos cartões.     |
| [`assets/`](assets/)           | Logotipos, fotografias, ilustrações e ícones.  |

## Executar localmente

Clone o repositório:

```bash
git clone https://github.com/marcelolukas/Aprenda-Ka-apor.git
cd Aprenda-Ka-apor
```

Em seguida, abra o `index.html` com uma extensão como **Live Server** ou utilize outro servidor HTTP local.

Como alguns recursos atuais usam o caminho `/Aprenda-Ka-apor/`, a forma mais fiel de testar esses caminhos é iniciar o servidor na pasta que contém o repositório e acessar:

```text
http://localhost:5500/Aprenda-Ka-apor/
```

## Formatação do código

O HTML, o CSS, o JavaScript e este README podem ser verificados com o Prettier:

```bash
npx prettier --check "**/*.{html,css,js,md}"
```

Para aplicar a formatação automaticamente:

```bash
npx prettier --write "**/*.{html,css,js,md}"
```

## Limitações atuais

- Os cartões ainda usam conteúdo e imagens provisórios.
- Os links “Conhecer sinal” ainda apontam para `#`.
- A navegação indica rotas como `/sobre`, `/sinais`, `/praticar` e `/projeto`, mas essas páginas ainda não estão implementadas neste repositório.
- O botão “Entre em Contato” aponta para `#contato`, mas a seção correspondente ainda não existe.
- A seção de prática ainda é apenas introdutória e não possui interação.
- Não há backend, cadastro de usuários ou banco de dados.

## Próximos passos

- Substituir os conteúdos provisórios por materiais documentados e validados.
- Criar páginas ou seções para as rotas da navegação.
- Implementar páginas de detalhes dos sinais.
- Desenvolver a experiência interativa de prática.
- Revisar conteúdo, acessibilidade e responsividade antes da publicação final.

## Histórico recente

### 09/12/2026 — Estrutura e documentação

- Correção da estrutura e da formatação do HTML.
- Estilização do campo de busca com ícone próprio.
- Inclusão da seção introdutória de prática.
- Atualização do README para refletir o estado atual do projeto.

### 04/12/2026 — Reformulação da página inicial

- Inclusão da apresentação do projeto, das seções informativas e da área inicial para explorar sinais.

### 29/11/2026 — Ícone de contato

- Inclusão de um ícone decorativo no link “Entre em Contato”.

## Referência

- [Universidade Federal do Pará — Linguagem e cultura Ka’apor](https://radio.ufpa.br/index.php/universidade-multicampi/linguagem-e-cultura-kaapor/)
