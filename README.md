[![Página de links da Esteadeb no computador e no celular](docs/banner.jpg)](https://esteadeb-links.vercel.app)

# Página de links da Esteadeb

Página com todos os links da [Esteadeb](https://www.esteadeb.org.br), feita para a biografia do Instagram. HTML, CSS e JavaScript puros, sem etapa de build. Hospedada na Vercel.

**No ar:** https://esteadeb-links.vercel.app

A publicação copia a branch `main` deste repositório, mas ainda não é automática: enquanto o projeto `esteadeb-links` da Vercel não estiver conectado ao GitHub, cada mudança precisa de uma nova publicação.

## Trocar, incluir ou remover um link

Tudo fica em `index.html`. Cada botão é um bloco `<li>`:

```html
<li>
  <a class="link" href="https://endereco">
    <span class="link__icone"><svg class="icone" aria-hidden="true"><use href="#i-site"/></svg></span>
    <span class="link__texto"><strong>Título do botão</strong><span>Texto de apoio</span></span>
    <svg class="icone link__seta" aria-hidden="true"><use href="#i-seta"/></svg>
  </a>
</li>
```

- **Ícones:** `matricula`, `promocao`, `evento`, `livro`, `formatura`, `modalidades`, `site`, `email`, `local`, `whatsapp`, `instagram`, `youtube`. Nos três últimos, use `class="icone icone--marca"`.
- **Link com prazo:** ponha `data-ate="2027-01-31T23:59:59-03:00"` no `<li>` e o botão some sozinho depois da data.
- **Seção em destaque:** `grupo grupo--destaque` no `<section>` deixa o fundo azul-marinho. O selo dourado é `<em class="selo">Texto</em>` antes do `<strong>`.
- **Botão dourado:** `link link--principal`. Use em um só link por página.

## Identidade visual

Valores tirados de esteadeb.org.br e definidos no início de `css/estilo.css`.

| Uso | Valor |
|---|---|
| Azul-marinho (painel, títulos, ícones) | `#16305E` |
| Dourado (ação principal, destaques) | `#F5A800` |
| Texto sobre o dourado | `#0F2D6B` |
| Fundo | `#F9FAFB` |
| Títulos | Nunito 900 |
| Textos | Nunito Sans |
| Cantos | 20px nos botões, 40px no painel |

## Pastas

```
index.html          Página e links
css/estilo.css      Estilos
js/validade.js      Esconde os links com prazo vencido
assets/             Logo, imagem de compartilhamento e fontes
docs/               Banner deste README (não vai para o site)
```

## Ver no computador

```
npx serve
```

Ícones: [Lucide](https://lucide.dev) (ISC) e [Simple Icons](https://simpleicons.org) (CC0). Fontes: Nunito e Nunito Sans (OFL).

Ao trocar o domínio, atualize `og:url` e `og:image` em `index.html`.
