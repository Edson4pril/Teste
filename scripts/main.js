/**
 * Virtualnauta - JavaScript Principal
 * Otimizado para Performance e Acessibilidade
 */

(function() {
    'use strict';

    // ==========================================
    // Configurações
    // ==========================================
    const CONFIG = {
        mobileBreakpoint: 768,
        scrollOffset: 80,
        animationDuration: 300
    };

    // ==========================================
    // Utilitários
    // ==========================================
    const utils = {
        /**
         * Verifica se o elemento está visível na viewport
         */
        isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        },

        /**
         * Adiciona classe com suporte a transições CSS
         */
        addClass(element, className) {
            if (element && !element.classList.contains(className)) {
                element.classList.add(className);
            }
        },

        /**
         * Remove classe com suporte a transições CSS
         */
        removeClass(element, className) {
            if (element && element.classList.contains(className)) {
                element.classList.remove(className);
            }
        },

        /**
         * Debounce para eventos de scroll e resize
         */
        debounce(func, wait = 250) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        /**
         * Throttle para eventos de scroll
         */
        throttle(func, limit = 250) {
            let inThrottle;
            return function executedFunction(...args) {
                if (!inThrottle) {
                    func(...args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        }
    };

    // ==========================================
    // Menu Mobile
    // ==========================================
    class MobileMenu {
        constructor() {
            this.toggle = document.querySelector('.nav-toggle');
            this.menu = document.querySelector('.nav-menu');
            this.menuLinks = this.menu ? this.menu.querySelectorAll('a') : [];
            this.isOpen = false;
            this.init();
        }

        init() {
            if (!this.toggle || !this.menu) return;

            this.toggle.addEventListener('click', () => this.toggleMenu());
            this.menuLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMenu());
            });

            // Fechar menu ao pressionar Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.closeMenu();
                }
            });

            // Fechar menu ao clicar fora
            document.addEventListener('click', (e) => {
                if (this.isOpen && 
                    !this.menu.contains(e.target) && 
                    !this.toggle.contains(e.target)) {
                    this.closeMenu();
                }
            });

            // Atualizar menu ao redimensionar
            window.addEventListener('resize', utils.debounce(() => {
                if (window.innerWidth > CONFIG.mobileBreakpoint) {
                    this.closeMenu();
                }
            }));
        }

        toggleMenu() {
            if (this.isOpen) {
                this.closeMenu();
            } else {
                this.openMenu();
            }
        }

        openMenu() {
            utils.addClass(this.menu, 'active');
            utils.addClass(this.toggle, 'active');
            this.isOpen = true;
            document.body.style.overflow = 'hidden';
        }

        closeMenu() {
            utils.removeClass(this.menu, 'active');
            utils.removeClass(this.toggle, 'active');
            this.isOpen = false;
            document.body.style.overflow = '';
        }
    }

    // ==========================================
    // Lazy Loading de Imagens
    // ==========================================
    class LazyLoader {
        constructor() {
            this.images = [];
            this.init();
        }

        init() {
            // Suporte nativo ao lazy loading
            if ('loading' in HTMLImageElement.prototype) {
                const nativeImages = document.querySelectorAll('img[loading="lazy"]');
                nativeImages.forEach(img => {
                    img.removeAttribute('loading');
                });
            } else {
                // Fallback para navegadores antigos
                this.loadImages();
                window.addEventListener('scroll', utils.throttle(() => this.loadImages(), 100));
                window.addEventListener('resize', utils.throttle(() => this.loadImages(), 100));
            }
        }

        loadImages() {
            const images = document.querySelectorAll('img[loading="lazy"]');
            
            images.forEach(img => {
                if (utils.isInViewport(img)) {
                    this.loadImage(img);
                }
            });
        }

        loadImage(img) {
            const src = img.getAttribute('src');
            if (!src || img.classList.contains('loaded')) return;

            img.addEventListener('load', () => {
                img.classList.add('loaded');
            }, { once: true });

            img.addEventListener('error', () => {
                // Mantém a imagem com source alternativa ou oculta
                img.style.display = 'none';
            }, { once: true });

            img.src = src;
        }
    }

    // ==========================================
    // Smooth Scroll
    // ==========================================
    class SmoothScroll {
        constructor() {
            this.init();
        }

        init() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => this.handleClick(e, anchor));
            });
        }

        handleClick(e, anchor) {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();

            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - CONFIG.scrollOffset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Atualiza URL sem scroll
            history.pushState(null, null, targetId);
        }
    }

    // ==========================================
    // Header Scroll Effect
    // ==========================================
    class HeaderScroll {
        constructor() {
            this.header = document.querySelector('.header');
            this.lastScroll = 0;
            this.init();
        }

        init() {
            if (!this.header) return;

            window.addEventListener('scroll', utils.throttle(() => this.handleScroll(), 100));
        }

        handleScroll() {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                utils.addClass(this.header, 'scrolled');
            } else {
                utils.removeClass(this.header, 'scrolled');
            }

            this.lastScroll = currentScroll;
        }
    }

    // ==========================================
    // Animation on Scroll
    // ==========================================
    class ScrollAnimations {
        constructor() {
            this.animatedElements = [];
            this.init();
        }

        init() {
            // Observar elementos com animação
            const observer = new IntersectionObserver(
                (entries) => this.handleIntersection(entries),
                {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                }
            );

            document.querySelectorAll('.course-card, .blog-card, .service-card').forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = `opacity ${CONFIG.animationDuration}ms ease, transform ${CONFIG.animationDuration}ms ease`;
                observer.observe(el);
                this.animatedElements.push(el);
            });
        }

        handleIntersection(entries) {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 50);
                }
            });
        }
    }

    // ==========================================
    // Form Validation
    // ==========================================
    class FormValidator {
        constructor() {
            this.forms = document.querySelectorAll('form');
            this.init();
        }

        init() {
            this.forms.forEach(form => {
                form.addEventListener('submit', (e) => this.handleSubmit(e, form));
                
                // Validação em tempo real
                form.querySelectorAll('input, textarea, select').forEach(field => {
                    field.addEventListener('blur', () => this.validateField(field));
                    field.addEventListener('input', () => this.clearError(field));
                });
            });
        }

        handleSubmit(e, form) {
            e.preventDefault();
            
            let isValid = true;
            const fields = form.querySelectorAll('input, textarea, select');

            fields.forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            if (isValid) {
                // Simular envio do formulário
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Enviando...';
                    submitBtn.disabled = true;

                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        alert('Formulário enviado com sucesso!');
                        form.reset();
                    }, 1000);
                }
            }
        }

        validateField(field) {
            const value = field.value.trim();
            const type = field.type;
            let isValid = true;

            // Remove erros anteriores
            this.clearError(field);

            // Validação de campos obrigatórios
            if (field.hasAttribute('required') && !value) {
                this.showError(field, 'Este campo é obrigatório');
                isValid = false;
            }

            // Validação de email
            if (type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    this.showError(field, 'Por favor, insira um email válido');
                    isValid = false;
                }
            }

            return isValid;
        }

        showError(field, message) {
            utils.addClass(field.parentElement, 'has-error');
            
            // Remove mensagem anterior se existir
            const existingError = field.parentElement.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }

            const errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            errorElement.textContent = message;
            field.parentElement.appendChild(errorElement);
        }

        clearError(field) {
            utils.removeClass(field.parentElement, 'has-error');
            const errorElement = field.parentElement.querySelector('.error-message');
            if (errorElement) {
                errorElement.remove();
            }
        }
    }

    // ==========================================
    // Copy to Clipboard
    // ==========================================
    class CopyToClipboard {
        constructor() {
            this.init();
        }

        init() {
            const copyButtons = document.querySelectorAll('.btn-copy');
            copyButtons.forEach(btn => {
                btn.addEventListener('click', (e) => this.handleCopy(e, btn));
            });
        }

        handleCopy(e, button) {
            e.preventDefault();
            e.stopPropagation();

            // Get text from data-copy attribute
            const textToCopy = button.getAttribute('data-copy');

            if (!textToCopy) {
                console.error('No text to copy found');
                return;
            }

            // Use the Clipboard API
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(textToCopy)
                    .then(() => this.showSuccess(button))
                    .catch(err => {
                        console.error('Failed to copy:', err);
                        this.fallbackCopy(textToCopy, button);
                    });
            } else {
                // Fallback for older browsers
                this.fallbackCopy(textToCopy, button);
            }
        }

        fallbackCopy(text, button) {
            try {
                // Create a temporary textarea element
                const textarea = document.createElement('textarea');
                textarea.value = text;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                this.showSuccess(button);
            } catch (err) {
                console.error('Fallback copy failed:', err);
            }
        }

        showSuccess(button) {
            const originalText = button.textContent;
            button.textContent = 'Copiado!';
            button.classList.add('copied');

            setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove('copied');
            }, 2000);
        }
    }

    // ==========================================
    // Application Modal
    // ==========================================
    class ApplicationModal {
        constructor() {
            this.modal = document.getElementById('applicationModal');
            this.form = document.getElementById('applicationForm');
            this.positionInput = document.getElementById('position');
            this.positionTitle = document.getElementById('modalPositionTitle');
            this.applyButtons = [];
            this.closeBtn = this.modal ? this.modal.querySelector('.modal-close') : null;
            this.cancelBtn = this.modal ? this.modal.querySelector('.modal-cancel') : null;
            this.init();
        }

        init() {
            if (!this.modal || !this.form) return;

            // Adicionar event listeners aos botões de candidatura (classe apply-btn)
            this.applyButtons = document.querySelectorAll('.apply-btn');
            this.applyButtons.forEach(btn => {
                btn.addEventListener('click', (e) => this.openModal(e, btn));
            });

            // Também capturar botões dentro de position-card que não tenham a classe apply-btn
            const positionButtons = document.querySelectorAll('.position-card .btn');
            positionButtons.forEach(btn => {
                btn.addEventListener('click', (e) => this.openModal(e, btn));
            });

            // Fechar ao clicar no botão de fechar
            if (this.closeBtn) {
                this.closeBtn.addEventListener('click', () => this.closeModal());
            }

            // Fechar ao clicar no botão de cancelar
            if (this.cancelBtn) {
                this.cancelBtn.addEventListener('click', () => this.closeModal());
            }

            // Fechar ao clicar fora do modal
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });

            // Fechar ao pressionar Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                    this.closeModal();
                }
            });

            // Submissão do formulário
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        openModal(e, button) {
            e.preventDefault();

            // Obter a posição a partir do botão ou do cartão
            let positionName = '';
            
            // Tentar obter do atributo data-position
            if (button.hasAttribute('data-position')) {
                positionName = button.getAttribute('data-position');
            } else {
                // Obter a partir do cartão
                const positionCard = button.closest('.position-card');
                const positionInfo = positionCard ? positionCard.querySelector('.position-info h3') : null;
                if (positionInfo) {
                    positionName = positionInfo.textContent;
                }
            }

            this.positionInput.value = positionName;
            this.positionTitle.textContent = positionName 
                ? `Candidatar-se a: ${positionName}` 
                : 'Preencha os seus dados para candidatar-se';

            // Adicionar localização se disponível
            if (positionName) {
                const positionCard = button.closest('.position-card');
                const positionMeta = positionCard ? positionCard.querySelector('.position-meta') : null;
                if (positionMeta) {
                    const location = positionMeta.textContent.trim().replace(/\s+/g, ' ');
                    this.positionTitle.textContent += ` - ${location}`;
                }
            }

            // Mostrar o modal
            this.modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Focar no primeiro campo
            const firstInput = this.form.querySelector('input[type="text"]');
            if (firstInput) {
                setTimeout(() => firstInput.focus(), 100);
            }
        }

        closeModal() {
            this.modal.classList.remove('active');
            document.body.style.overflow = '';
            this.form.reset();
        }

        handleSubmit(e) {
            e.preventDefault();

            const submitBtn = this.form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Validar campos
            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData.entries());

            // Simular envio
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            // Simular tempo de processamento
            setTimeout(() => {
                // Mostrar mensagem de sucesso
                this.showSuccess();

                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }

        showSuccess() {
            // Substituir o formulário pela mensagem de sucesso
            const successHtml = `
                <div class="modal-success">
                    <div class="success-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <h3>Candidatura Enviada!</h3>
                    <p>Obrigado pelo seu interesse em joiningar a nossa equipa. A sua candidatura foi recebida com sucesso e será analisada em breve.</p>
                    <button type="button" class="btn btn-primary" onclick="this.closest('.modal-overlay').classList.remove('active'); document.body.style.overflow = ''; document.getElementById('applicationForm').reset(); document.querySelector('.modal-form').innerHTML = document.getElementById('applicationForm').dataset.originalContent || this.getOriginalFormContent();">Fechar</button>
                </div>
            `;

            // Guardar o conteúdo original do formulário
            if (!this.form.dataset.originalContent) {
                this.form.dataset.originalContent = this.form.innerHTML;
            }

            this.form.innerHTML = successHtml;

            // Fechar automaticamente após 5 segundos
            setTimeout(() => {
                this.closeModal();
                // Restaurar o formulário
                if (this.form.dataset.originalContent) {
                    this.form.innerHTML = this.form.dataset.originalContent;
                    this.form.removeAttribute('data-original-content');
                    // Re-adicionar o event listener de submissão
                    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
                }
            }, 5000);
        }

        getOriginalFormContent() {
            return `
                <input type="hidden" id="position" name="position" value="">
                
                <div class="form-group">
                    <label for="candidateName">Nome Completo *</label>
                    <input type="text" id="candidateName" name="name" required placeholder="O seu nome completo">
                </div>
                
                <div class="form-group">
                    <label for="candidateEmail">Email *</label>
                    <input type="email" id="candidateEmail" name="email" required placeholder="seu@email.com">
                </div>
                
                <div class="form-group">
                    <label for="candidatePhone">Telefone</label>
                    <input type="tel" id="candidatePhone" name="phone" placeholder="+351 123 456 789">
                </div>
                
                <div class="form-group">
                    <label for="candidateLinkedin">LinkedIn (opcional)</label>
                    <input type="url" id="candidateLinkedin" name="linkedin" placeholder="https://linkedin.com/in/seu-perfil">
                </div>
                
                <div class="form-group">
                    <label for="candidateExperience">Experiência Profissional *</label>
                    <textarea id="candidateExperience" name="experience" required rows="4" placeholder="Descreva brevemente a sua experiência profissional relevante..."></textarea>
                </div>
                
                <div class="form-group">
                    <label for="candidateCV">Currículo (CV) *</label>
                    <div class="file-upload-wrapper">
                        <input type="file" id="candidateCV" name="cv" accept=".pdf,.doc,.docx" required>
                        <div class="file-upload-info">
                            <span class="file-upload-icon">📄</span>
                            <span class="file-upload-text">Clique para selecionar ou arraste o ficheiro aqui</span>
                            <span class="file-upload-formats">Formatos aceites: PDF, DOC, DOCX (máx. 5MB)</span>
                        </div>
                    </div>
                </div>
                
                <div class="form-group checkbox-group">
                    <input type="checkbox" id="candidateConsent" name="consent" required>
                    <label for="candidateConsent">Concordo com a política de privacidade e autorizo o processamento dos meus dados pessoais para efeitos de recrutamento.</label>
                </div>
                
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary modal-cancel">Cancelar</button>
                    <button type="submit" class="btn btn-primary">Enviar Candidatura</button>
                </div>
            `;
        }
    }

    // ==========================================
    // Initialize Everything
    // ==========================================
    document.addEventListener('DOMContentLoaded', () => {
        new MobileMenu();
        new LazyLoader();
        new SmoothScroll();
        new HeaderScroll();
        new ScrollAnimations();
        new FormValidator();
        new CopyToClipboard();
        new ApplicationModal();
    });

    // ==========================================
    // Performance Monitoring (opcional)
    // ==========================================
    if ('performance' in window && window.performance.mark) {
        window.addEventListener('load', () => {
            const timing = performance.getEntriesByType('navigation')[0];
            if (timing) {
                const loadTime = timing.loadEventEnd - timing.domContentLoadedEventEnd;
                console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
            }
        });
    }

})();
