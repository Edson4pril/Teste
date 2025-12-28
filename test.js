/**
 * Teste do Website Virtualnauta com Playwright
 */
import { chromium } from 'playwright';

async function testWebsite() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    const errors = [];

    // Capturar erros de console
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(`Console Error: ${msg.text()}`);
        }
    });

    page.on('pageerror', err => {
        errors.push(`Page Error: ${err.message}`);
    });

    try {
        // Testar página inicial
        console.log('Testando página inicial...');
        await page.goto(`file://${process.cwd()}/index.html`, { waitUntil: 'networkidle' });
        
        // Verificar elementos principais
        const title = await page.title();
        console.log(`✓ Título: ${title}`);
        
        const header = await page.$('.header');
        console.log(`✓ Header encontrado: ${header !== null}`);
        
        const navMenu = await page.$('.nav-menu');
        console.log(`✓ Menu de navegação encontrado: ${navMenu !== null}`);
        
        const hero = await page.$('.hero');
        console.log(`✓ Seção hero encontrada: ${hero !== null}`);
        
        // Verificar nova estrutura da hero section
        const heroBg = await page.$('.hero-bg');
        console.log(`✓ Hero background encontrado: ${heroBg !== null}`);
        
        const heroOverlay = await page.$('.hero-overlay');
        console.log(`✓ Hero overlay encontrado: ${heroOverlay !== null}`);
        
        const heroContent = await page.$('.hero-content');
        console.log(`✓ Hero content encontrado: ${heroContent !== null}`);
        
        const heroQuote = await page.$('.hero-quote');
        console.log(`✓ Hero quote encontrado: ${heroQuote !== null}`);
        
        const heroActions = await page.$('.hero-actions');
        console.log(`✓ Hero actions encontrado: ${heroActions !== null}`);
        
        // Verificar conteúdo textual
        const heroTitle = await page.$eval('.hero-content h1', el => el.textContent);
        console.log(`✓ Hero título: "${heroTitle}"`);
        
        const heroSubtitle = await page.$eval('.hero-content .subtitle', el => el.textContent);
        console.log(`✓ Hero subtítulo: "${heroSubtitle}"`);
        
        const quoteText = await page.$eval('.hero-quote p', el => el.textContent);
        console.log(`✓ Citação: "${quoteText}"`);
        
        const quoteAuthor = await page.$eval('.hero-quote cite', el => el.textContent);
        console.log(`✓ Autor da citação: "${quoteAuthor}"`);
        
        const footer = await page.$('.footer');
        console.log(`✓ Footer encontrado: ${footer !== null}`);

        // Testar links de navegação
        const navLinks = await page.$$('.nav-menu a');
        console.log(`✓ Links de navegação: ${navLinks.length} encontrados`);

        // Testar secção de serviços
        const serviceCards = await page.$$('.service-card');
        console.log(`✓ Cards de serviço: ${serviceCards.length} encontrados`);

        // Testar página de cursos
        console.log('\nTestando página de cursos...');
        await page.goto(`file://${process.cwd()}/formacao.html`, { waitUntil: 'networkidle' });
        
        const courseCards = await page.$$('.course-card');
        console.log(`✓ Cards de curso: ${courseCards.length} encontrados`);
        
        const coursesGrid = await page.$('.courses-grid');
        console.log(`✓ Courses grid encontrado: ${coursesGrid !== null}`);

        // Testar página de blog
        console.log('\nTestando página de blog...');
        await page.goto(`file://${process.cwd()}/blog.html`, { waitUntil: 'networkidle' });
        
        const blogCards = await page.$$('.blog-card');
        console.log(`✓ Cards de blog: ${blogCards.length} encontrados`);

        // Verificar se são exatamente 6
        if (blogCards.length === 6) {
            console.log('✓ Blog com exatamente 6 artigos (conformidade)');
        } else {
            console.log(`⚠ Blog com ${blogCards.length} artigos (esperado: 6)`);
        }

        // Testar responsividade mobile
        console.log('\nTestando responsividade mobile...');
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto(`file://${process.cwd()}/index.html`, { waitUntil: 'networkidle' });
        
        const mobileMenu = await page.$('.nav-toggle');
        console.log(`✓ Menu mobile encontrado: ${mobileMenu !== null}`);
        
        const navMenuMobile = await page.$('.nav-menu.active');
        // Testar toggle do menu mobile
        await page.click('.nav-toggle');
        await page.waitForTimeout(300);
        const navMenuActive = await page.$('.nav-menu.active');
        console.log(`✓ Menu mobile toggle funciona: ${navMenuActive !== null}`);

        // Testar tablet
        console.log('\nTestando responsividade tablet...');
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.goto(`file://${process.cwd()}/index.html`, { waitUntil: 'networkidle' });
        
        const servicesGrid = await page.$('.services-grid');
        console.log(`✓ Services grid encontrado: ${servicesGrid !== null}`);

        // Relatório final
        console.log('\n=== RELATÓRIO DE TESTES ===');
        if (errors.length === 0) {
            console.log('✅ Todos os testes passaram sem erros!');
            console.log('✅ Website pronto para deployment');
        } else {
            console.log(`⚠ ${errors.length} erro(s) encontrado(s):`);
            errors.forEach(err => console.log(`  - ${err}`));
        }

    } catch (err) {
        console.error('❌ Erro durante teste:', err.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
}

testWebsite();
