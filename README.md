# Veda Água — site institucional

Site estático em HTML, CSS e JavaScript nativos, publicado diretamente na branch `main`. Não requer servidor Node, npm, processo de build nem API. O projeto pode ser servido por Apache ou Nginx.

## Hospedagem Hostinger

Para hospedagem compartilhada (hPanel): publique `index.html`, `styles.css`, `script.js`, `.htaccess` e a pasta `assets/` na raiz `public_html`. Se estiver usando implantação automatizada via GitHub, configure o deploy para enviar esses arquivos à raiz pública do domínio. Apenas conectar um repositório ao GitHub não ativa automaticamente o deploy em todo plano: verifique a configuração Git da Hostinger, o diretório de publicação e a URL do domínio. **Não publique a pasta `.git`.**

Se a integração Git copiar todo o repositório, os arquivos originais PNG e o documento `informações` permanecerão públicos em seu diretório (não contêm segredos evidentes); para evitar isso, configure um deploy que selecione apenas os arquivos do site.

## Testes

Sem build: `python3 -m http.server 8080` na raiz e abra `http://localhost:8080`.
Verificações estáticas: `node --check script.js` e conferência de links/assets no navegador.

## Direção visual e mídias

Cores Veda Água: azul-marinho, azul e branco; estética editorial inspirada na referência Brex, sem reproduzir a marca ou a cor laranja. O scroll stack foi adaptado à pilha de cartões com `position: sticky` e transformações progressivas por `requestAnimationFrame`, sem interferir na rolagem nativa. As imagens do Pexels são ilustrativas — não representam obras realizadas pela Veda Água. Fontes via Google Fonts com fallback de sistema. Se desejar disponibilidade de mídia sem terceiros, substitua as URLs do Pexels e das fontes por cópias locais com licenças adequadas. Fotografias de obras próprias podem substituir cada fundo em `styles.css` e cada imagem em `index.html`.

## Atendimento

Dados comerciais e WhatsApps do documento institucional `informações`. O formulário foi substituído por links de contato direto para não depender de backend ou deixar solicitações sem entrega.