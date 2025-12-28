/**
 * Virtualnauta - Article Page Controller
 * Carrega e exibe artigos dinamicamente a partir do ficheiro JSON
 */

(function() {
    'use strict';

    // ==========================================
    // Article Loader
    // ==========================================
    class ArticleLoader {
        constructor() {
            this.container = document.getElementById('article-container');
            this.articleId = this.getArticleIdFromUrl();
            this.init();
        }

        /**
         * Obtém o ID do artigo a partir dos parâmetros da URL
         */
        getArticleIdFromUrl() {
            const urlParams = new URLSearchParams(window.location.search);
            return urlParams.get('id');
        }

        /**
         * Inicializa o carregamento do artigo
         */
        async init() {
            if (!this.articleId) {
                this.showError('Artigo não especificado. Por favor, selecione um artigo a partir da página do blog.');
                return;
            }

            try {
                const article = await this.fetchArticle(this.articleId);
                if (article) {
                    this.renderArticle(article);
                    this.updatePageTitle(article);
                } else {
                    this.showError('Artigo não encontrado. O artigo que procura pode ter sido removido.');
                }
            } catch (error) {
                console.error('Erro ao carregar artigo:', error);
                this.showError('Erro ao carregar o artigo. Por favor, tente novamente mais tarde.');
            }
        }

        /**
         * Busca o artigo no ficheiro JSON
         */
        async fetchArticle(id) {
            try {
                const response = await fetch('data/articles.json');
                if (!response.ok) {
                    throw new Error('Falha ao carregar dados dos artigos');
                }

                const data = await response.json();
                return data.articles.find(article => article.id === id);
            } catch (error) {
                throw error;
            }
        }

        /**
         * Renderiza o artigo na página
         */
        renderArticle(article) {
            const formattedDate = this.formatDate(article.date);
            const tagsHtml = this.renderTags(article.tags);

            const articleHtml = `
                <div class="article-header">
                    <div class="container">
                        <div class="article-meta">
                            <span class="article-category">${article.category}</span>
                            <span class="article-date">${formattedDate}</span>
                        </div>
                        <h1 class="article-title">${article.title}</h1>
                        <p class="article-subtitle">${article.subtitle}</p>
                        <div class="article-author">
                            <span>Por ${article.author}</span>
                        </div>
                    </div>
                </div>

                <div class="article-body">
                    <div class="container">
                        <div class="article-text">
                            ${article.content}
                        </div>

                        <div class="article-tags">
                            <h5>Tags:</h5>
                            <div class="tags-list">
                                ${tagsHtml}
                            </div>
                        </div>

                        <div class="article-share">
                            <h5>Partilhar artigo:</h5>
                            <div class="share-buttons">
                                <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}"
                                   target="_blank" rel="noopener noreferrer" class="share-btn linkedin" aria-label="Partilhar no LinkedIn">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                                        <rect x="2" y="9" width="4" height="12"/>
                                        <circle cx="4" cy="4" r="2"/>
                                    </svg>
                                </a>
                                <a href="https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(article.title)}"
                                   target="_blank" rel="noopener noreferrer" class="share-btn twitter" aria-label="Partilhar no Twitter">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                                    </svg>
                                </a>
                                <a href="mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(window.location.href)}"
                                   class="share-btn email" aria-label="Partilhar por email">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                        <polyline points="22,6 12,13 2,6"/>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            this.container.innerHTML = articleHtml;
        }

        /**
         * Formata a data para apresentação
         */
        formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString('pt-BR', options);
        }

        /**
         * Renderiza as tags do artigo
         */
        renderTags(tags) {
            if (!tags || tags.length === 0) return '';

            return tags.map(tag =>
                `<span class="tag">${tag}</span>`
            ).join('');
        }

        /**
         * Atualiza o título da página
         */
        updatePageTitle(article) {
            document.title = `${article.title} - Virtualnauta`;

            // Update meta description
            const metaDescription = document.querySelector('meta[name="description"]');
            if (metaDescription) {
                metaDescription.setAttribute('content', article.excerpt);
            }
        }

        /**
         * Exibe uma mensagem de erro
         */
        showError(message) {
            this.container.innerHTML = `
                <div class="error-message">
                    <div class="container">
                        <div class="error-content">
                            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="10"/>
                                <line x1="12" y1="8" x2="12" y2="12"/>
                                <line x1="12" y1="16" x2="12.01" y2="16"/>
                            </svg>
                            <h2>Ocorreu um erro</h2>
                            <p>${message}</p>
                            <a href="blog.html" class="btn btn-primary">Ver todos os artigos</a>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    // ==========================================
    // Initialize
    // ==========================================
    document.addEventListener('DOMContentLoaded', () => {
        new ArticleLoader();
    });

})();
