# Portfólio — Deuzenias da Costa Lima Silva

Portfólio profissional de **Deuzenias Silva**, Desenvolvedor Java Júnior com foco em back-end e full stack. O site foi construído **do zero**, sem frameworks, bibliotecas, dependências externas, processo de build ou instalação.

> **Stack:** HTML5 semântico · CSS3 moderno (Grid, Flexbox, variáveis e temas) · JavaScript puro (Vanilla JS)

> **Site publicado:** <https://afeliciosilva.github.io/portfolio-deuzenias/> (GitHub Pages)

---

## Visão geral

- **Tema escuro e claro** com preferência salva em `localStorage` (chave `deuzenias-theme`).
- **Layout responsivo** para desktop, tablet e mobile, sem overflow horizontal.
- **Menu mobile acessível**: abre/fecha, bloqueia a rolagem, fecha com `Esc`, prende o foco e devolve o foco ao botão.
- **Navegação com rolagem suave** e destaque automático da seção ativa (scrollspy).
- **Barra de progresso de leitura** e botão flutuante de retorno ao topo.
- **Filtro interativo de competências** por categoria, com contagem e status acessível.
- **Timeline de experiência profissional** com período, atividades detalhadas e tecnologias em cada vaga (Speedio e Pro Educacional).
- **Botão de copiar e-mail** com fallback para navegadores sem Clipboard API.
- **Formulário de contato via `mailto`**, com validação no cliente e máscara de contagem de caracteres. Nenhum dado é enviado ou armazenado pelo site.
- **Microinterações** com CSS e JS, respeitando `prefers-reduced-motion` e `prefers-contrast`.
- **Estilos de impressão** para gerar uma versão limpa em PDF.
- **SEO e compartilhamento**: metadados, Open Graph, Twitter Card, JSON-LD (`Person`), `robots.txt`, `sitemap.xml` e `site.webmanifest`.

---

## Estrutura do projeto

```text
.
├── index.html            # Página completa (HTML5 semântico)
├── styles.css            # Design, temas, responsividade e animações
├── script.js             # Interações e acessibilidade (JS puro)
├── site.webmanifest      # Manifest para instalação/PWA básica
├── robots.txt            # Diretivas para mecanismos de busca
├── sitemap.xml           # Sitemap com a URL publicada no GitHub Pages
├── README.md
└── assets/
    ├── favicon.svg       # Favicon vetorial
    ├── favicon-32.png    # Fallback PNG 32×32
    ├── apple-touch-icon.png
    ├── og-image.svg      # Fonte vetorial da imagem social
    └── og-image.png      # Imagem Open Graph 1200×630
```

---

## Como abrir localmente

O site funciona ao abrir `index.html` diretamente no navegador. Para reproduzir o comportamento de um servidor real (recomendado para testar manifest e Clipboard API), use um servidor estático simples:

```bash
# Python 3
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

Alternativas:

```bash
# Node.js
npx serve .

# PHP
php -S localhost:8000
```

> Não é necessário `npm install`, bundler ou qualquer etapa de compilação.

---

## Personalização

### 1. Cores e tipografia

Os tokens ficam no topo de `styles.css`, em `:root` (tema escuro) e `:root[data-theme="light"]` (tema claro):

```css
:root {
  --accent: #34d399;
  --accent-2: #38bdf8;
  --bg: #05080e;
  --text: #e9f0f9;
  /* ... */
}
```

Altere `--accent`, `--accent-2`, `--bg`, `--surface` e `--text` para mudar a identidade visual. As fontes são definidas em `--font-sans` e `--font-mono` e usam apenas fontes do sistema, sem download externo.

### 2. Conteúdo

Todo o conteúdo textual está em `index.html`, organizado em seções comentadas:

| Seção | Âncora |
| --- | --- |
| Início / Hero | `#inicio` |
| Sobre e objetivo | `#sobre` |
| Competências | `#competencias` |
| Experiência | `#experiencia` |
| Projetos | `#projetos` |
| Formação | `#formacao` |
| Contato | `#contato` |

### 3. E-mail e telefone

O e-mail `dacostadeuzenias@gmail.com` aparece no HTML e como constante no `script.js`. Ao trocar, atualize:

- Os links `mailto:` e o texto visível em `index.html`.
- O atributo `data-email` do botão `#copy-email`.
- A constante `destination` no `script.js`.
- O bloco JSON-LD no `<head>`.

O telefone aparece nos links `tel:` e no texto da seção de contato.

### 4. Projetos

Cada projeto é um `<article class="project-card">` com link de repositório e, quando existir, link de demonstração. Para adicionar um projeto:

1. Copie um card existente dentro de `.projects-grid`.
2. Atualize título, descrição, tags e URLs.
3. A ilustração é feita em CSS; reutilize uma classe `project-art--*` ou crie uma nova.
4. Mantenha `target="_blank"` com `rel="noopener noreferrer"` em links externos.

> Os projetos exibidos foram verificados no GitHub e apenas repositórios públicos reais são listados. **Pro Educacional** é o único com deploy online confirmado; os demais exibem somente o repositório.

### 5. Experiência profissional

A seção `#experiencia` é uma timeline com dois cartões (`<article class="timeline-item">`). Cada cartão contém:

- `.timeline-meta`: período (`.timeline-period`) e tipo de vínculo (`.timeline-type`).
- `.timeline-head`: logo em texto (`.company-logo--speedio` ou `.company-logo--pro`), cargo (`<h3>`) e empresa (`.company-name`).
- `.timeline-list`: lista de atividades, com marcadores gerados em CSS.
- `.tag-list`: tecnologias utilizadas.

Conteúdo atual:

| Empresa | Cargo | Período |
| --- | --- | --- |
| Speedio | Desenvolvedor Full Stack | Janeiro de 2023 — Dezembro de 2025 |
| Pro Educacional | Desenvolvedor Front-end React.js (Freelancer) | Projeto freelancer · 1 mês |

O primeiro cartão usa a classe extra `timeline-item--featured`, que aplica um destaque discreto à experiência mais longa. Para adicionar outra experiência, copie um `<article class="timeline-item">` inteiro e atualize período, cargo, empresa, atividades e tags.

Ao alterar cargos, empresas ou períodos, atualize também `hasOccupation` e `worksFor` no bloco JSON-LD do `<head>` para manter os dados estruturados coerentes com a página.

### 6. Imagem Open Graph e ícones

A imagem social é gerada localmente a partir de `assets/og-image.svg`. Para regerar o PNG com Chrome headless:

```bash
chrome --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 \
  --screenshot="assets/og-image.png" \
  "file:///caminho/para/assets/og-image.svg"
```

As URLs absolutas de `og:image`, `twitter:image` e `og:url` (além do `link rel="canonical"`) já apontam para o endereço publicado no GitHub Pages: `https://afeliciosilva.github.io/portfolio-deuzenias/`. Se o site mudar de domínio, atualize esses valores em `index.html`, o `url` e o `image` do JSON-LD, o `sitemap.xml` e o `robots.txt` — redes sociais exigem URL absoluta.

### 7. Tema inicial

O tema padrão é escuro. A preferência é lida antes da renderização por um script inline no `<head>`, evitando flash de tema incorreto. Para mudar o padrão, ajuste o valor inicial em:

```js
var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
```

---

## Acessibilidade

- Estrutura semântica com `header`, `nav`, `main`, `section`, `article`, `footer`.
- Um único `<h1>` e hierarquia de títulos coerente.
- Link “Pular para o conteúdo principal”.
- Foco visível customizado em todos os elementos interativos.
- Menu mobile com `aria-expanded`, `aria-controls`, foco preso e fechamento por `Esc`.
- Filtros com `aria-pressed` e status via `role="status"` / `aria-live`.
- Formulário com `label`, `aria-invalid`, mensagens de erro associadas e foco no primeiro campo inválido.
- Suporte a `prefers-reduced-motion` (desativa animações) e `prefers-contrast` (reforça bordas e textos).
- Imagens decorativas com `aria-hidden`; ícones em sprite SVG.

---

## Deploy estático

O projeto é 100% estático e pode ser publicado em qualquer hospedagem:

### GitHub Pages

O site está publicado em **<https://afeliciosilva.github.io/portfolio-deuzenias/>** a partir do repositório [Afeliciosilva/portfolio-deuzenias](https://github.com/Afeliciosilva/portfolio-deuzenias).

1. Envie os arquivos para o repositório (branch `main`).
2. Em **Settings → Pages**, selecione **Deploy from a branch**: branch `main` e pasta `/ (root)`.
3. Aguarde o fim do build e acesse a URL gerada. Se o domínio mudar, ajuste as URLs absolutas de Open Graph, o `sitemap.xml` e o `robots.txt`.

### Netlify / Vercel / Cloudflare Pages

- **Build command:** vazio
- **Output directory:** `.` (raiz do projeto)

---

## Compatibilidade

Testado em navegadores modernos baseados em Chromium. Usa recursos como `IntersectionObserver`, `matchMedia`, `Clipboard API` (com fallback), `dvh`, `aspect-ratio` e `overflow: clip`. Em navegadores mais antigos, o conteúdo continua acessível e as animações são ignoradas.

---

## Contato

- **E-mail:** dacostadeuzenias@gmail.com
- **Telefone:** (85) 99712-4389
- **LinkedIn:** <https://linkedin.com/in/deuzenias-silva>
- **GitHub:** <https://github.com/Afeliciosilva>
- **Localização:** Fortaleza, CE

---

## Licença

Conteúdo, textos e identidade visual pertencem a Deuzenias da Costa Lima Silva. O código pode ser usado como referência de estudo.
