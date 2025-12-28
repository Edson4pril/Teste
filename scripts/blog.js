/**
 * Virtualnauta - Blog Page Controller
 * Carrega e exibe artigos dinamicamente a partir do ficheiro JSON
 */

(function() {
    'use strict';

    // ==========================================
    // Blog Loader
    // ==========================================
    class BlogLoader {
        constructor() {
            this.grid = document.querySelector('.blog-grid');
            this.init();
        }

        /**
         * Inicializa o carregamento dos artigos
         */
        async init() {
            if (!this.grid) return;

            try {
                const articles = await this.fetchArticles();
                this.renderArticles(articles);
            } catch (error) {
                console.error('Erro ao carregar artigos:', error);
                this.showError();
            }
        }

        /**
         * Busca todos os artigos do ficheiro JSON
         */
        async fetchArticles() {
            try {
                const response = await fetch('data/articles.json');
                if (!response.ok) {
                    throw new Error('Falha ao carregar dados dos artigos');
                }
                const data = await response.json();
                return data.articles;
            } catch (error) {
                throw error;
            }
        }

        /**
         * Formata a data para apresentação
         */
        formatDate(dateString) {
            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return new Date(dateString).toLocaleDateString('pt-BR', options);
        }

        /**
         * Renderiza todos os artigos no blog
         */
        renderArticles(articles) {
            if (!articles || articles.length === 0) {
                this.grid.innerHTML = '<p class="no-articles">Nenhum artigo disponível no momento.</p>';
                return;
            }

            this.grid.innerHTML = articles.map(article => this.renderArticleCard(article)).join('');

            // Re-initialize scroll animations for new elements
            if (typeof ScrollAnimations !== 'undefined') {
                new ScrollAnimations();
            }
        }

        /**
         * Renderiza um único cartão de artigo
         */
        renderArticleCard(article) {
            const formattedDate = this.formatDate(article.date);

            return `
                <article class="blog-card">
                    <div class="blog-image">
                        <img src="${article.image}" alt="${article.title}" loading="lazy" onerror="this.src='images/blog-placeholder.jpg'">
                    </div>
                    <div class="blog-content">
                        <div class="blog-meta">
                            <span class="blog-date">${formattedDate}</span>
                            <span class="blog-category">${article.category}</span>
                        </div>
                        <h3>${article.title}</h3>
                        <p>${article.excerpt}</p>
                        <a href="article.html?id=${article.id}" class="btn btn-link">Ler mais</a>
                    </div>
                </article>
            `;
        }

        /**
         * Exibe mensagem de erro
         */
        showError() {
            this.grid.innerHTML = `
                <div class="error-message">
                    <p>Erro ao carregar artigos. Por favor, tente novamente mais tarde.</p>
                </div>
            `;
        }
    }

    // ==========================================
    // Initialize
    // ==========================================
    document.addEventListener('DOMContentLoaded', () => {
        new BlogLoader();
    });

})();
