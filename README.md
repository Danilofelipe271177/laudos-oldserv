# Laudos OLDSERV — versão GitHub Pages (dados no aparelho)

Aplicativo mobile de laudos de segurança contra incêndio com operação por voz.
Versão estática para GitHub Pages: **sem servidor e sem IA em nuvem**.

Interface modernizada com a skill UI/UX Pro Max (minimalismo funcional +
profundidade/vidro sutil em cabeçalho e navegação), adaptada à marca OLDSERV
(grafite + vermelho) e à leitura em campo: superfície de trabalho clara,
alvos de toque ≥48px, navegação inferior flutuante e painel de voz em
destaque. Funções, fluxos e dados salvos não mudaram.

## Como funciona

- O operador fala (reconhecimento de voz pt-BR do navegador, quando disponível)
  ou cola/digita a transcrição.
- A **interpretação assistida local**, neste aparelho, transforma a fala em
  campos propostos. A tela **“O que a IA entendeu”** mostra cada valor com o
  trecho da fala de origem; nada é aplicado sem confirmação e nada é inventado —
  o que não foi dito vira pendência.
- Módulos ativos com **modelos provisórios declarados** (sem validade oficial
  até validação do responsável técnico):
  SPDA, estanqueidade da rede de hidrantes e aceitação do sistema de combate
  a incêndio. Os demais tipos aparecem como “em breve”; LT41, “modelo a confirmar”.
- Checklist editável, não conformidades, ensaio de pressão com cronômetro e
  gráfico, fotos por item/TAG, documento A4 imprimível (salvar PDF pelo
  navegador) e assinatura desenhada do RT com travamento e nova revisão.

## Dados e limites (honestos)

- Clientes, laudos e fotos ficam **só neste aparelho/navegador**
  (armazenamento local). Limpar os dados do navegador apaga tudo.
- Use **Ajuda → Exportar backup JSON** com frequência e guarde o arquivo
  fora do aparelho. Importar substitui os dados atuais, após confirmação.
- Assinatura desenhada na tela **não** é assinatura ICP-Brasil/gov.br.
- AVCB/CLCB quem emite é o Corpo de Bombeiros; o app gera o laudo/relatório
  técnico de apoio.
- Após a primeira visita com internet, o app abre offline (service worker).
  Atualizações chegam pela rede primeiro; ao publicar versão nova, aumente
  `CACHE_VERSION` em `sw.js`.

## Arquivos

- `index.html` — aplicativo completo (HTML/CSS/JS, sem dependências)
- `manifest.webmanifest`, `icon.svg` — instalação como app
- `sw.js` — offline após a primeira visita
- `.nojekyll` — publicação direta no GitHub Pages

Caminhos relativos: funciona em `https://danilofelipe271177.github.io/laudos-oldserv/`.
