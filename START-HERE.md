# La Rúcula — versão simples para VS Code

Esta versão usa apenas HTML, CSS, JavaScript e JSON. Não precisa de instalar Node, React ou qualquer framework.

## Ver o site

1. Extraia o ZIP.
2. Abra a pasta `la-rucula-static` no Visual Studio Code.
3. Abra `index.html` com a extensão **Live Server**.

Também pode abrir `index.html` diretamente no navegador, mas o Live Server reproduz melhor o funcionamento de um site publicado.

## Onde editar

- Página inicial: `index.html`
- Sobre nós: `sobre-nos.html`
- Menu: `menu.html`
- Reservas: `reservas.html`
- Contactos: `contactos.html`
- Design completo: `assets/css/styles.css`
- Funcionalidades: `assets/js/main.js`
- Dados do restaurante (cópia organizada): `assets/data/site.json`
- Menu completo em JSON (cópia organizada): `assets/data/menu.json`
- Fotografias: `assets/images/`
- Favicon e ícones: `assets/icons/`

## Publicar no GitHub Pages

Carregue o conteúdo desta pasta na raiz do repositório. Em **Settings → Pages**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`.

## SEO incluído

Cada página tem título e descrição próprios, canonical URL, Open Graph, Twitter Cards e dados estruturados de restaurante. Também estão incluídos `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon e página 404.

Antes do lançamento real, confirme o domínio final em todas as tags que usam `https://www.larucula.pt` e ligue o formulário de reservas ao email ou à plataforma escolhida pelo restaurante. Atualmente, o formulário funciona como demonstração visual e não envia dados.

## Nota importante

Os ficheiros HTML são a versão visível e principal do site. Os JSON estão incluídos para manter os dados organizados, mas alterações feitas apenas nos JSON não mudam automaticamente os HTML. Para alterações rápidas, edite diretamente a página HTML correspondente.
