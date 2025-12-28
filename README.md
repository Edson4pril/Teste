# Website Virtualnauta - Versão Otimizada

## Descrição do Projeto

Este é o código-fonte otimizado do website da Virtualnauta - Sistemas Informáticos. O projeto foi refeito com foco em performance, acessibilidade e consistência visual.

## Estrutura do Projeto

```
/
├── index.html          # Página inicial
├── sobre.html          # Página sobre nós
├── servicos.html       # Página de serviços
├── formacao.html       # Página de cursos/-formação
├── recrutamento.html   # Página de carreiras
├── prompts.html        # Página de ChatGPT Prompts
├── blog.html           # Blog (6 artigos)
├── parcerias.html      # Página de parcerias
├── contato.html        # Página de contacto
│
├── styles/
│   └── main.css        # Stylesheet principal (otimizado)
│
├── scripts/
│   └── main.js         # JavaScript principal (otimizado)
│
├── images/
│   ├── icon-*.svg      # Ícones SVG otimizados
│   ├── partner-*.svg   # Logos de parceiros
│   ├── course-*.jpg    # Imagens dos cursos (placeholders)
│   └── blog-*.jpg      # Imagens do blog (placeholders)
│
├── robots.txt          # Configurações para motores de busca
└── sitemap.xml         # Mapa do site para SEO
```

## Melhorias Implementadas

### 1. Correção de Links
- Todos os links internos utilizam caminhos relativos consistentes
- Navegação funcional em todas as páginas
- Links do rodapé padronizados

### 2. Estrutura Padronizada
- Layout consistente em todas as páginas
- Header fixo com menu de navegação responsivo
- Grid system moderno e adaptativo
- Footer com informações completas

### 3. Blog Otimizado
- Reduzido para exatamente 6 artigos
- Layout consistente de cards
- Metadados uniformizados (data, categoria)
- Imagens com aspect-ratio 16:9

### 4. Performance Otimizada
- CSS centralizado e minificado (princípio)
- JavaScript com lazy loading nativo
- Imagens com carregamento lazy
- Transições e animações otimizadas
- Suporte a prefers-reduced-motion
- Flexbox e Grid CSS modernos

### 5. Acessibilidade
- Estrutura semântica HTML5
- Atributos ARIA apropriados
- Contraste de cores adequado
- Navegação por teclado
- Suporte a leitores de ecrã

## Como Usar

### Substituir Imagens Placeholder
As imagens nas pastas `images/course-*.jpg` e `images/blog-*.jpg` são placeholders SVG. Para usar imagens reais:

1. Substitua os ficheiros por imagens nos formatos:
   - JPG ou PNG para fotografias
   - WebP para melhor compressão
   - Dimensão recomendada: 640x360 pixels (16:9)

2. Para melhor performance, converta as imagens para WebP:
   ```bash
   # Exemplo usando cwebp
   cwebp input.jpg -o output.webp
   ```

### Personalizar Cores
Edite o ficheiro `styles/main.css` e modifique as variáveis CSS:
```css
:root {
    --color-primary: #2563eb;      /* Cor principal */
    --color-secondary: #64748b;    /* Cor secundária */
    --color-accent: #0ea5e9;       /* Cor de destaque */
    /* ... outras variáveis */
}
```

### Adicionar Novos Artigos ao Blog
Para adicionar mais artigos, insira novos cards no `blog.html`:
```html
<article class="blog-card">
    <div class="blog-image">
        <img src="images/blog-novo-artigo.jpg" alt="Título do Artigo" loading="lazy">
    </div>
    <div class="blog-content">
        <span class="blog-date">DD MMM YYYY</span>
        <span class="blog-category">Categoria</span>
        <h3>Título do Artigo</h3>
        <p>Descrição do artigo...</p>
        <a href="#" class="btn btn-link">Ler mais</a>
    </div>
</article>
```

## Deploy

### Hospedagem Local
Basta abrir o ficheiro `index.html` num navegador.

### Hospedagem Web
1. Faça upload de todos os ficheiros para o seu servidor web
2. Configure o domínio para apontar para a pasta onde estão os ficheiros
3. O site funcionará em qualquer servidor web (Apache, Nginx, etc.)

### GitHub Pages
1. Crie um repositório no GitHub
2. Faça push de todos os ficheiros
3. Ative GitHub Pages nas configurações
4. O site estará disponível em `username.github.io/repo-name`

## Ferramentas Recomendadas

### Para Otimização de Imagens
- **Squoosh** (https://squoosh.app) - Compressão online
- **ImageMagick** - Ferramenta de linha de comandos
- **TinyPNG** - Compressão PNG/JPG

### Para Minificação
- **CSSNano** - Minificação de CSS
- **Terser** - Minificação de JavaScript

### Para Testes
- **Lighthouse** - Análise de performance
- **PageSpeed Insights** - Métricas de velocidade
- **Wave** - Testes de acessibilidade

## Suporte

Para questões ou sugestões, contacte-nos através da página de contacto do próprio website.

## Licença

Este projeto foi criado pela MiniMax Agent.
