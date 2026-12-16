# Veda Água — Engenharia e Impermeabilização

Site estático em português para atendimento em Cuiabá e região. HTML, CSS e JavaScript nativos. Não há etapa de compilação, dependências de servidor ou chaves de API.

## Publicação na Hostinger

A raiz publicada deve conter `index.html`, `styles.css`, `script.js`, `.htaccess` e a pasta `assets/` completa. Use a branch `main` e a pasta pública do domínio, normalmente `public_html`. O envio automático depende da integração configurada no painel da hospedagem. Confira se o domínio serve o arquivo da raiz e se as imagens e fontes carregam após a publicação.

Não inclua a pasta `.git`. Os PNG originais e o documento `informações` na raiz do repositório são referências de produção. Não são necessários para renderizar a página. Se todo o repositório for copiado para a raiz pública, esses originais também ficarão acessíveis.

## Abertura animada

O mosaico adapta a referência DriftWall do React Bits fornecida no projeto para CSS e JavaScript nativos. A perspectiva é aplicada ao conjunto, e cada coluna repete dois grupos idênticos em sentidos alternados. Para atualizar uma foto, altere a propriedade `--photo` no grupo correspondente em `index.html`. O script cria a segunda cópia automaticamente.

- Em telas maiores há quatro colunas com seis imagens cada.
- Até 720 px, o mosaico exibe as primeiras quatro imagens das três primeiras colunas. As demais ficam fora da composição móvel. O movimento é mais lento e não acompanha o toque.
- O botão de pausa conserva a escolha ao rolar. A animação é suspensa fora da tela e em abas ocultas. O modo de movimento reduzido exibe o mosaico estático.
- A seção de soluções usa cartões com posição fixa durante parte da rolagem e redução progressiva de escala em telas maiores. A página preserva a rolagem nativa.

## Imagens e fontes

O logotipo em `assets/veda-agua.webp` vem do PNG da marca. Em `assets/images/`, os seis arquivos com o prefixo `obra-` são recortes do material enviado pela Veda Água. As outras 18 imagens são ilustrações geradas com IA para representar aplicações, ambientes e acabamentos. Não devem ser apresentadas como obras executadas pela empresa.

Entre as referências visuais consultadas estão a [aplicação de manta em cobertura](https://www.pexels.com/photo/worker-installing-waterproofing-membrane-on-roof-39238313/) e o [pátio residencial com piscina](https://www.pexels.com/photo/modern-brazilian-patio-with-pool-and-seating-29334485/). A página usa somente arquivos locais. As fontes DM Sans e Manrope estão em WOFF2 com as respectivas licenças em `assets/fonts/`.

Os contatos via WhatsApp seguem o documento institucional `informações`. Não há formulário nem armazenamento de dados no site.

## Verificação local

Execute `node --check script.js` para verificar a sintaxe. Para inspecionar a página, sirva a raiz com um servidor HTTP estático. Verifique a abertura em 320, 390, 768, 1366 e 1920 px, a pausa e a retomada do mosaico, o menu móvel, a navegação até as soluções e a legibilidade dos cartões. Confira também a página com movimento reduzido.
