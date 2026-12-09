# Aprende Ka’apor

Site estático de apresentação do projeto Aprende Ka’apor. A página introduz o povo Ka’apor e sua língua de sinais e oferece uma seção experimental para explorar sinais. O projeto busca aproximar tecnologia, valorização cultural e divulgação de informações sobre essa língua.

## Conteúdo

- Cabeçalho com logotipo, navegação e link de contato.
- Apresentação do projeto e imagem de destaque.
- Seções sobre o povo Ka’apor, seus conhecimentos e sua língua de sinais.
- Protótipo de cartões de sinais com campo de busca.

## Estrutura

| Arquivo ou pasta | Descrição |
| --- | --- |
| [index.html](index.html) | Estrutura e conteúdo da página. |
| [style.css](style.css) | Estilos gerais, layout responsivo e animações. |
| [card.css](card.css) | Estilos complementares para cartões de sinais. |
| [script.js](script.js) | Revelação de conteúdo durante a rolagem e filtro de busca dos cartões. |
| [assets/](assets/) | Logotipos, fotografias, ícones e imagens usados na página. |

## Executar localmente

O site não usa dependências, etapa de compilação ou gerenciador de pacotes. Abra `index.html` em um navegador ou inicie um servidor HTTP local na pasta do projeto. Um servidor local é útil para conferir o comportamento e os caminhos das imagens no mesmo contexto de hospedagem.

## Comportamento e limitações atuais

- A busca filtra os cartões existentes pelo texto visível em cada cartão.
- Elementos marcados para revelação aparecem ao entrar na área visível. O efeito é omitido quando o navegador não oferece `IntersectionObserver` ou quando a pessoa prefere movimento reduzido.
- Os cartões são conteúdo provisório: nomes, descrições e imagens ainda precisam ser substituídos por materiais documentados e validados.
- Os links “Conhecer sinal” ainda usam `#` e não abrem páginas de detalhes.
- A navegação aponta para caminhos como `/sobre` e `/sinais`, mas este repositório contém somente a página estática e não implementa essas rotas.
- O link “Entre em Contato” aponta para `#contato`; não há atualmente uma seção com esse identificador.

## Acessibilidade

- A página declara o idioma como português do Brasil e usa regiões semânticas de navegação e conteúdo principal.
- Imagens informativas têm texto alternativo; o ícone do contato tem texto alternativo vazio por ser decorativo junto ao rótulo do link.
- A navegação por links pode ser feita por teclado, e os estilos incluem estados de foco visível.
- As animações de rolagem respeitam a preferência do sistema por movimento reduzido.

## Histórico

### 07/12/2026 — Documentação da página atual

Consolidado o README para descrever a página de apresentação, a busca de sinais, os efeitos de rolagem e as limitações que permanecem no protótipo. Removidos marcadores de conflito de merge e corrigidos problemas de codificação do texto.

### 04/12/2026 — Reformulação da página inicial

A página inicial foi reformulada com apresentação do projeto, seções informativas sobre o povo Ka’apor e uma área inicial para explorar sinais. O conteúdo dos cartões permaneceu provisório.

### 29/11/2026 — Ícone de contato

Adicionado ao cabeçalho um ícone decorativo de envelope no link “Entre em Contato”.

## Referência

- [Universidade Federal do Pará — Linguagem e cultura Ka’apor](https://radio.ufpa.br/index.php/universidade-multicampi/linguagem-e-cultura-kaapor/)
