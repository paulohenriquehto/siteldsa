# LP Estetica Automotiva (Google Ads -> WhatsApp)

Landing page focada em conversao com carregamento rapido, SEO tecnico e rastreamento para Meta Pixel + Google Tags.

## Stack recomendada (agilidade + SEO + tags)

- `HTML + CSS + JS puro` para maxima velocidade e baixa complexidade.
- Hospedagem recomendada: `Cloudflare Pages`, `Netlify` ou `Vercel` (site estatico).
- Tagueamento: `Google Tag Manager` como camada central.
- Conversoes: Google Ads via GTM e Meta Pixel no codigo base (ja pronto no template).

## Arquivos

- `index.html`: estrutura da LP, SEO, schema, GTM e Pixel.
- `styles.css`: layout responsivo, rapido e focado em CTA.
- `script.js`: cliques de WhatsApp com evento no `dataLayer` e Meta Pixel + envio de UTM na mensagem.
- `robots.txt`: orientacao de rastreio para buscadores.
- `sitemap.xml`: mapa basico do site.
- `politica-de-privacidade.html` e `termos-de-uso.html`: paginas legais para reforcar confianca e conformidade.

## Ajustes obrigatorios antes de publicar

1. Trocar dominio e URLs:
   - `https://www.seudominio.com.br/` em `index.html`, `robots.txt` e `sitemap.xml`.
2. Configurar WhatsApp:
   - Editar `whatsappNumber` em `script.js`.
3. Configurar GTM:
   - Trocar `GTM-XXXXXXX` em `index.html`.
4. Configurar Meta Pixel:
   - Trocar `000000000000000` em `index.html`.
5. Ajustar dados de negocio no Schema:
   - Nome, telefone, cidade, links sociais em `index.html`.

## Como rodar local

Use qualquer servidor estatico no diretorio do projeto. Exemplo:

```bash
python3 -m http.server 8080
```

Depois abra:

`http://localhost:8080`

## Evento de conversao principal

Todos os botoes com classe `.js-whatsapp` disparam:

- `dataLayer.push({ event: "whatsapp_click", cta_position: "..." })`
- `fbq("trackCustom", "WhatsAppClick")`
- `fbq("track", "Lead")`

Assim voce consegue marcar `whatsapp_click` como conversao no Google Ads via GTM.
