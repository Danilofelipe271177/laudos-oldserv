# Laudos OLDSERV — versão GitHub Pages (dados no aparelho)

Aplicativo mobile de laudos de segurança contra incêndio com operação por voz.
Versão estática para GitHub Pages: **sem servidor e sem IA em nuvem**.

Interface modernizada com a skill UI/UX Pro Max (minimalismo funcional +
profundidade/vidro sutil em cabeçalho e navegação), adaptada à marca OLDSERV
(grafite + vermelho) e à leitura em campo: superfície de trabalho clara,
alvos de toque ≥48px, navegação inferior flutuante e painel de voz em
destaque.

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
  gráfico, fotos por item/TAG, documento A4, **PDF real gerado no aparelho**
  (baixar ou compartilhar, ex.: WhatsApp; imprimir pelo navegador continua
  como alternativa) e assinatura desenhada do RT com travamento e nova revisão.
- A assinatura desenhada é **registrada automaticamente ao terminar cada
  traço** (sem travar) e já aparece no documento e no PDF; “Assinar e
  travar laudo” é o passo que trava a edição.
- **Assinar com gov.br**: fluxo guiado na aba Documento — gerar o PDF final,
  assinar no Portal oficial <https://assinador.iti.br/> (conta gov.br prata
  ou ouro), baixar o arquivo assinado pelo ícone de download e anexar o PDF
  ao laudo. O anexo fica em tabela própria do IndexedDB, pode ser baixado/
  compartilhado/substituído/removido e entra no backup JSON. O app nunca
  pede CPF, senha ou código gov.br, não valida a criptografia nem afirma a
  validade jurídica — a conferência oficial é em
  <https://validar.iti.gov.br/>. Se o laudo for editado depois do anexo, o
  app avisa que o PDF assinado pode não corresponder ao conteúdo atual; nova
  revisão não herda assinatura nem anexo.

## Dados e limites (honestos)

- Clientes, laudos e fotos ficam **só neste aparelho/navegador**, no
  **IndexedDB (Dexie)** — espaço bem maior para fotos que o armazenamento
  antigo. Dados da versão anterior (localStorage
  `oldserv-laudos-pages-v1`) são migrados automaticamente na primeira
  abertura, conferidos após a gravação e mantidos como cópia de segurança
  neste navegador (não atualizada a cada alteração). Se o IndexedDB falhar,
  o app usa essa cópia antiga e avisa na tela.
- Limpar os dados do navegador apaga tudo. Use **Ajuda → Exportar backup
  JSON** com frequência e guarde o arquivo fora do aparelho. Importar
  substitui os dados atuais, após confirmação. Backup antigo importa;
  backup novo exporta clientes, laudos e fotos.
- Assinatura desenhada na tela **não** é assinatura ICP-Brasil/gov.br.
  A assinatura gov.br é eletrônica avançada, feita fora do app no Portal
  oficial; o PDF assinado anexado é registro do usuário.
- AVCB/CLCB quem emite é o Corpo de Bombeiros; o app gera o laudo/relatório
  técnico de apoio.
- Após a primeira visita com internet, o app abre offline (service worker
  `laudos-oldserv-v5`, incluindo `vendor/`). Atualizações chegam pela rede
  primeiro; ao publicar versão nova, aumente `CACHE_VERSION` em `sw.js`.

## Bibliotecas vendorizadas (`vendor/`, sem CDN em runtime)

Baixadas dos pacotes oficiais no npm, versões fixas. Dexie e signature_pad
carregam na abertura; pdfmake + fontes carregam sob demanda na primeira
geração de PDF e ficam em cache para uso offline.

| Biblioteca | Versão | Arquivo | Tamanho | SHA-256 | Licença |
|---|---|---|---:|---|---|
| Dexie.js | 4.4.7 | `vendor/dexie.min.js` | 96.272 B | `cb8f25adfa9df62e466ab2ce0c1d7c06cfc0dd2651256b2b022ccd923bfc9a1a` | Apache-2.0 |
| signature_pad | 5.1.11 | `vendor/signature_pad.umd.min.js` | 17.679 B | `9b478b43bab01fd3876ae48fc962a347a099f2f66f40b6f64f2dd49536b3b6fd` | MIT |
| pdfmake | 0.3.16 | `vendor/pdfmake.min.js` | 896.120 B | `28badb36711234eadc7b7e02fbf645de1a33ded496db18fb975fd82d888a35e4` | MIT |
| pdfmake fontes Roboto (vfs) | 0.3.16 | `vendor/vfs_fonts.js` | 854.773 B | `f3db5ac36ce8c9a6a3f55d5d00c2a0e21a3d7698db149dff22f4e670ffcfd5c4` | MIT (pdfmake) |

Textos de licença e avisos em `vendor/licenses/`
(`Dexie-Apache-2.0.txt`, `Dexie-NOTICE.txt`, `signature_pad-MIT.txt`,
`pdfmake-MIT.txt`).

## Arquivos

- `index.html` — aplicativo (HTML/CSS/JS)
- `vendor/` — bibliotecas locais e licenças (acima)
- `manifest.webmanifest`, `icon.svg` — instalação como app
- `sw.js` — offline após a primeira visita
- `.nojekyll` — publicação direta no GitHub Pages

Caminhos relativos: funciona em `https://danilofelipe271177.github.io/laudos-oldserv/`.
