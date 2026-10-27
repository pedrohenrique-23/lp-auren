# Entregas do projeto AUREN

## Identidade, estrutura e documentação
- [x] Desenvolver uma landing page completa para a **AUREN**, marca fictícia de relógios de luxo contemporâneos, como peça de portfólio de Front-End.
- [x] Utilizar exclusivamente HTML5 semântico, CSS3 e JavaScript puro; não utilizar React, Vue, Next.js, Tailwind CSS ou bibliotecas de interface. Separar estrutura HTML, estilos CSS e lógica JavaScript.
- [x] Manter o projeto simples e executável localmente sem configuração complexa.
- [x] Criar `index.html`, `style.css`, `script.js`, `assets/images/`, `assets/videos/` e `README.md`; adicionar outros arquivos apenas com justificativa técnica clara.
- [x] Criar README em português com nome e descrição, objetivo, tecnologias, funcionalidades, estrutura, instruções locais, créditos das imagens, explicação dos efeitos e melhorias futuras.
- [x] Relatar apenas testes realmente executados; não inventar resultados Lighthouse, métricas nem testes.

## Direção de arte e experiência de marca
- [x] Apresentar a AUREN como marca conceitual com assinatura “Beyond the Ordinary.”, comunicando precisão, elegância, engenharia, exclusividade e design atemporal.
- [x] Construir identidade original de minimalismo premium, estética editorial e cinematográfica, composição assimétrica planejada, tipografia expressiva, imagens grandes, contraste entre escuro e claro, espaço negativo, elementos gráficos discretos e animações suaves.
- [x] Usar a paleta sugerida: preto profundo `#0A0A0A`, branco suave `#F5F3EE`, cinza metálico `#A5A5A0` e dourado discreto `#B9A16B`.
- [x] Não copiar as referências Shakers ou Rolex. Evitar excesso de dourado, gradientes chamativos, sombras exageradas, cantos arredondados em todos os elementos e aparência de template genérico de IA.

## Header, hero e manifesto
- [x] Header discreto, elegante e legível sobre imagens, com logotipo tipográfico AUREN, links Coleção, Manifesto e Engenharia, link de contato, navegação responsiva e menu mobile funcional; fundo inicialmente transparente e alteração sutil durante a rolagem.
- [x] Hero cinematográfico como seção principal, com título “Beyond the Ordinary”, frase curta sobre a filosofia, relógio premium em destaque e composição visual com profundidade.
- [x] Hero com animação sequencial de textos, movimento suave da imagem, parallax sutil durante a rolagem, profundidade entre imagem/título/elementos decorativos, CTA para explorar a coleção, indicador de rolagem e microinteração no botão.
- [x] Imagem protagonista de produto de alta qualidade, fundo escuro e iluminação cinematográfica; carregar prioritariamente o visual principal.
- [x] Manifesto editorial sobre precisão, tempo, design e excelência, com frase curta e impactante, tipografia grande, quebras intencionais, espaçamento generoso, revelação progressiva de palavras ou linhas ao rolar, transições discretas e legibilidade preservada.

## Coleção, engenharia e profundidade
- [x] Apresentar três modelos conceituais: AUREN One, AUREN Meridian e AUREN Noctis.
- [x] Cada modelo tem imagem própria, nome, descrição breve, característica de design e link funcional para explorar o modelo; usar composição editorial variada e alinhamentos alternados.
- [x] Revelar produtos ao entrarem em tela, aplicar parallax discreto nas imagens, microinterações de cursor e transições suaves com layout responsivo.
- [x] Não inventar especificações técnicas complexas desnecessárias; deixar claro que o conteúdo é conceitual.
- [x] Seção de engenharia e detalhes com imagens amplas de mostrador, ponteiros, caixa, pulseira e acabamento metálico, textos curtos, layout editorial, linhas gráficas finas, animações de entrada, parallax em velocidades diferentes e destaque de precisão e cuidado.
- [x] Criar pausa visual e aprofundar a narrativa da marca na seção de engenharia.
- [x] Experiência interativa de profundidade: resposta sutil ao movimento do mouse, perspectiva e sensação de profundidade; usar CSS 3D (`perspective`, `transform-style`, `rotateX`/`rotateY`) quando apropriado, sem deformações excessivas.
- [x] Não simular modelo 3D completo com resultado visual ruim nem acrescentar Three.js sem necessidade e explicação prévia. Em celular, trocar interação dependente do mouse por toque apropriado ou apresentação estática elegante.

## CTA final, footer e navegação honesta
- [x] CTA final com mensagem curta e sofisticada convidando a conhecer a coleção, tipografia expressiva, imagem ou fundo marcante, botão com microinteração e transição suave ao rodapé.
- [x] Não implementar compras nem formulários que aparentem funcionar sem backend. Links devem apontar para seções reais ou exibir resposta honesta.
- [x] Footer com logotipo AUREN, assinatura, links internos, links sociais somente se tiverem destinos válidos, aviso discreto de projeto conceitual e ano atualizado automaticamente por JavaScript.

## Movimento, responsividade e acessibilidade
- [x] Parallax moderado e suave em imagens selecionadas, sem saltos nem prejuízo de desempenho, reduzido/desativado em dispositivos e contextos apropriados.
- [x] Usar Intersection Observer para scroll reveal reutilizável com fade-in, deslocamento vertical/horizontal, revelação de imagens e entrada sequencial de grupos.
- [x] Sequência de entrada do hero rápida, compreensível e hierárquica; movimento tipográfico discreto; estados de hover e foco em controles reforçam qualidade sem cansar.
- [x] Respeitar `prefers-reduced-motion`; nenhuma informação essencial pode depender de movimento e o conteúdo deve permanecer compreensível com animações desativadas.
- [x] Funcionar em celulares a partir de aproximadamente 320 px, tablets, notebooks e monitores grandes; abordagem mobile-first quando fizer sentido.
- [x] Garantir ausência de rolagem horizontal indesejada, tipografia fluida com `clamp()`, imagens responsivas, navegação acessível, animações adaptadas para telas menores, alvos de toque adequados e layouts próprios onde necessários.
- [x] Usar HTML semântico, hierarquia correta de títulos, contraste adequado, textos alternativos informativos, foco visível, teclado e controles acessíveis no menu mobile.

## Código, imagens, SEO e resultados esperados
- [x] Evitar bibliotecas desnecessárias, listeners de scroll redundantes, animações contínuas pesadas e duplicação injustificada; usar `requestAnimationFrame` somente quando apropriado, preferir `transform`/`opacity` e nomes de classes claros.
- [x] Definir dimensões de imagem quando possível, usar lazy loading fora da primeira dobra, priorizar a imagem crítica do hero e evitar erros de console e links/botões sem ação.
- [x] Usar imagens relacionadas à identidade: relógios com fundo escuro/neutro, iluminação de estúdio, detalhes metálicos, composição editorial e qualidade adequada a telas grandes.
- [x] Priorizar recursos originais/coerentes com os produtos fictícios; não usar fotografias proprietárias de Rolex ou outras marcas nem apresentar terceiros como fotos oficiais AUREN.
- [x] Se usar imagens externas, verificar URL, licença compatível com portfólio e registrar origem/licença. Sem imagem disponível, usar placeholder claramente identificado e explicar substituição; não inventar URL nem deixar imagem quebrada.
- [x] Incluir SEO: title, meta description, idioma `pt-BR`, viewport, favicon se disponível, estrutura semântica, títulos coerentes e Open Graph básico quando apropriado; não incluir dados estruturados de empresa real nem alegações comerciais falsas.
- [x] Considerar concluído quando: landing page consistente e completa; todas as seções implementadas; parallax e scroll reveal funcionando; animações de entrada implementadas; profundidade/experiência 3D funcionando; página responsiva; navegação funcional; sem erros relevantes no console; imagens carregando; movimento reduzido respeitado; código organizado/documentado; execução local simples.
- [x] Na entrega final, apresentar resumo, estrutura final, execução local, dependências, recursos visuais que precisem ser substituídos/configurados, limitações conhecidas e melhorias recomendadas.

## Evidências de verificação

- [x] `node --check script.js` sem erros; inspeção estrutural de âncoras, IDs, imagens e arquivos passou.
- [x] Servidor HTTP local respondeu 200 para `/`, `/manus-routes.json`, `/style.css`, `/script.js` e `/favicon.svg`.
- [x] Preview verificado visualmente em viewports de 1440 px, 390 px e 320 px; cinco imagens carregaram com dimensões naturais válidas.
- [x] Menu mobile testado por script no navegador: abre, `Escape` fecha, `aria-expanded` retorna a `false`; ano dinâmico retornou 2026.
- [x] Não foram executados testes Lighthouse nem auditorias automatizadas de acessibilidade.
