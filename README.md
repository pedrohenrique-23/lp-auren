# AUREN — Beyond the Ordinary

Landing page conceitual para uma marca fictícia de relojoaria contemporânea. O projeto explora uma experiência editorial e cinematográfica com HTML semântico, CSS moderno e JavaScript puro.

## Objetivo

Apresentar a identidade AUREN por meio de uma narrativa visual sobre tempo, precisão e design. A página é um estudo de portfólio; a marca, os modelos e as mensagens são fictícios. Não há compras, formulários ou canal comercial funcional.

## Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, `clamp()`, transforms, media queries e preferência de movimento reduzido)
- JavaScript puro (Intersection Observer, `requestAnimationFrame`, eventos nativos)

Não há framework, biblioteca de interface, pacote NPM nem dependências externas.

## Funcionalidades

- Header transparente com mudança sutil no scroll e menu responsivo acessível.
- Hero editorial com entrada sequencial, imagem de destaque, CTA e indicação de rolagem.
- Manifesto com hierarquia tipográfica e revelações progressivas.
- Coleção conceitual AUREN One, Meridian e Noctis em composições alternadas.
- Engenharia com fotografia macro e anotações de materiais.
- Estudo CSS 3D de um mostrador, com inclinação sutil por mouse em telas com ponteiro preciso; no celular e com movimento reduzido, fica estático.
- Scroll reveal, parallax discreto e estados de foco/hover, com fallback sem Intersection Observer.
- Ano do rodapé atualizado via JavaScript.
- Metadados de busca, Open Graph e favicon SVG próprio.

## Estrutura

```text
auren/
├── index.html
├── style.css
├── script.js
├── favicon.svg
├── app.config.ts
├── manus-routes.json
├── TODO.md
├── README.md
└── assets/
    ├── images/
    └── videos/
```

As imagens são geradas para este conceito e armazenadas no Manus Managed Storage. O HTML usa os caminhos `/manus-storage/async-images/...` fornecidos pelo serviço. Em uma hospedagem independente, substitua-os por arquivos locais próprios em `assets/images/` e ajuste `src`, `preload` e `og:image` em `index.html`. Não há vídeos neste projeto; `assets/videos/` fica reservado conforme a estrutura inicial.

## Execução local

Na pasta do projeto, inicie um servidor estático local:

```bash
python3 -m http.server 3000
```

Abra `http://localhost:3000`. Também é possível usar qualquer servidor estático equivalente. Não abra o HTML diretamente como `file://`, pois alguns recursos do navegador funcionam melhor em um servidor HTTP.

**Nota sobre as imagens:** os caminhos gerenciados `/manus-storage/` são resolvidos no Preview/hospedagem do projeto. As cinco imagens foram verificadas no Preview e carregaram com dimensões naturais válidas. Para que as fotografias apareçam fora desse ambiente, faça download das imagens finais geradas e coloque-as em `assets/images/`, depois atualize os cinco caminhos de imagem em `index.html`.

## Créditos visuais

Fotografias de produto conceituais geradas por IA para este projeto AUREN: hero, AUREN One, AUREN Meridian, AUREN Noctis e macro de engenharia. Não são fotografias de produtos reais nem de marcas de terceiros. O mostrador interativo é uma composição CSS criada neste projeto.

## Efeitos principais

O Intersection Observer adiciona a classe `is-visible` quando elementos entram no campo de visão; sem suporte ou quando `prefers-reduced-motion: reduce` está ativo, o conteúdo aparece sem depender de animação. Um único handler de rolagem, agrupado com `requestAnimationFrame`, atualiza o estado do header e o deslocamento moderado de elementos selecionados. O estudo de mostrador usa camadas CSS em perspectiva; em ponteiros finos, a rotação reage ao mouse e retorna ao centro ao sair da área.

## Verificações executadas

O JavaScript passou em `node --check`. Um script de inspeção confirmou arquivos requeridos, seções e rota declarada; a análise do HTML confirmou IDs únicos, âncoras internas resolvidas e atributo `alt` em todas as imagens. O servidor local respondeu com HTTP 200 para a página, CSS, JavaScript, favicon e manifesto de rotas. No navegador do Preview, foram observadas capturas em 1440 px, 390 px e 320 px de largura; as cinco imagens carregaram com dimensões naturais válidas, e o menu mobile abriu e fechou via Escape com o estado ARIA correto. A rolagem real confirmou o acionamento do reveal em quatro imagens, e as fotos preencheram os quadros sem sobras. Não foram executados Lighthouse, medições de performance ou testes em outros navegadores.

## Limitações conhecidas

- A identidade e os três modelos são ficcionais e não representam especificações ou ofertas comerciais.
- Os caminhos de Managed Storage exigem o ambiente Manus; para distribuição independente, substitua os recursos por arquivos locais com licença adequada.
- Não foram adicionados links sociais nem canais de contato fictícios.
- A renderização e o comportamento podem variar entre navegadores; verifique em dispositivos e navegadores-alvo antes de publicar.

## Melhorias futuras

- Baixar e incluir cópias locais otimizadas das imagens geradas para distribuição independente.
- Configurar uma URL canônica e imagem Open Graph definitiva quando existir um domínio de publicação.
- Fazer uma rodada de verificação manual em navegadores e tamanhos de tela adicionais e medir performance após definir a hospedagem final.
