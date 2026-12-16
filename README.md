# Veda Água — Engenharia e Impermeabilização

Site estático em português para atendimento em Cuiabá e região. HTML, CSS e JavaScript nativos. Não há etapa de compilação, dependências de servidor ou chaves de API.

## Publicação na Hostinger

A raiz publicada deve conter `index.html`, `styles.css`, `script.js`, `.htaccess` e a pasta `assets/` completa. Use a branch `main` e a pasta pública do domínio, normalmente `public_html`. O envio automático depende da integração configurada no painel da hospedagem. Confira se o domínio serve o arquivo da raiz e se as imagens e fontes carregam após a publicação.

Não inclua a pasta `.git`. Os originais de referência antes armazenados na raiz permanecem recuperáveis pelo histórico do Git. Os recursos necessários à página são locais, incluindo as fotografias e fontes.

## Abertura animada

O mosaico adapta a referência DriftWall do React Bits fornecida no projeto para CSS e JavaScript nativos. A perspectiva é aplicada ao conjunto, e cada coluna repete dois grupos idênticos em sentidos alternados. Para atualizar uma foto, altere a propriedade `--photo` no grupo correspondente em `index.html`. O script cria a segunda cópia automaticamente.

- Em telas maiores há quatro colunas com seis imagens cada.
- Até 720 px, o mosaico exibe as primeiras quatro imagens das três primeiras colunas. As demais ficam fora da composição móvel. O movimento é mais lento e não acompanha o toque.
- O botão de pausa conserva a escolha ao rolar. A animação é suspensa fora da tela e em abas ocultas. O modo de movimento reduzido exibe o mosaico estático.
- A seção de soluções usa cartões com posição fixa durante parte da rolagem e redução progressiva de escala em telas maiores. A página preserva a rolagem nativa.

## Imagens e fontes

O catálogo contém 24 fotografias reais distintas, sendo quatro registros do acervo da Veda Água e 20 fotografias de referência do Pexels e Wikimedia Commons. Nenhuma imagem gerada por IA é utilizada. Consulte [CREDITOS.md](CREDITOS.md) e [creditos.html](creditos.html) para autoria, licença e origem de cada fotografia.

As versões do mosaico em `assets/images/fotos/` têm 760 × 520 px. O celular recebe versões de 480 × 330 px na subpasta `mobile/`; os cartões e a galeria carregam versões maiores em `hd/` sob demanda. Os recortes foram feitos a partir dos originais disponíveis, com edição convencional, sem inventar detalhes. As fontes DM Sans e Manrope estão em WOFF2, com as respectivas licenças em `assets/fonts/`.

Os contatos via WhatsApp seguem as informações institucionais fornecidas pela empresa. Não há formulário nem armazenamento de dados no site.

## Verificação local

Execute `node --check script.js` para verificar a sintaxe. Para inspecionar a página, sirva a raiz com um servidor HTTP estático. Verifique a abertura em 320, 390, 768, 1366 e 1920 px, a pausa e a retomada do mosaico, o menu móvel, a navegação até as soluções e a legibilidade dos cartões. Confira também a página com movimento reduzido.
