const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 375, height: 812 }
    });
    const page = await context.newPage();

    // Collect console messages
    const consoleMessages = [];
    const consoleErrors = [];

    page.on('console', msg => {
        consoleMessages.push({ type: msg.type(), text: msg.text() });
        if (msg.type() === 'error') {
            consoleErrors.push(msg.text());
        }
    });

    page.on('pageerror', error => {
        consoleErrors.push(error.message);
    });

    // Test homepage
    console.log('=== Testing Homepage (index.html) ===');
    await page.goto('https://bx71l32big22.space.minimax.io/index.html');
    await page.waitForLoadState('networkidle');
    
    // Check mobile menu
    const menuToggle = await page.$('.nav-toggle');
    console.log('Menu toggle exists:', !!menuToggle);
    
    // Check footer alignment on mobile
    const footerContent = await page.$eval('.footer-grid', el => ({
        display: getComputedStyle(el).display,
        gridTemplateColumns: getComputedStyle(el).gridTemplateColumns,
        textAlign: getComputedStyle(el.parentElement.parentElement).textAlign
    }));
    console.log('Footer grid structure:', footerContent);

    // Test blog page
    console.log('\n=== Testing Blog Page (blog.html) ===');
    await page.goto('https://bx71l32big22.space.minimax.io/blog.html');
    await page.waitForLoadState('networkidle');
    
    // Check mobile menu on blog
    const blogMenuToggle = await page.$('.nav-toggle');
    console.log('Blog menu toggle exists:', !!blogMenuToggle);
    
    // Try to click menu toggle
    if (blogMenuToggle) {
        await blogMenuToggle.click();
        await page.waitForTimeout(500);
        const navMenuActive = await page.$('.nav-menu.active');
        console.log('Mobile menu opened:', !!navMenuActive);
    }

    // Test article page
    console.log('\n=== Testing Article Page (article.html) ===');
    await page.goto('https://bx71l32big22.space.minimax.io/article.html');
    await page.waitForLoadState('networkidle');
    
    // Check mobile menu on article
    const articleMenuToggle = await page.$('.nav-toggle');
    console.log('Article menu toggle exists:', !!articleMenuToggle);
    
    // Try to click menu toggle
    if (articleMenuToggle) {
        await articleMenuToggle.click();
        await page.waitForTimeout(500);
        const articleNavMenuActive = await page.$('.nav-menu.active');
        console.log('Article mobile menu opened:', !!articleNavMenuActive);
    }

    // Check contact page
    console.log('\n=== Testing Contact Page (contato.html) ===');
    await page.goto('https://bx71l32big22.space.minimax.io/contato.html');
    await page.waitForLoadState('networkidle');
    
    // Check contact methods alignment
    const contactMethods = await page.$$('.contact-method');
    console.log('Number of contact methods:', contactMethods.length);
    
    const contactMethodStyle = contactMethods.length > 0 ? 
        await contactMethods[0].evaluate(el => getComputedStyle(el)) : null;
    console.log('Contact method alignment:', contactMethodStyle ? {
        flexDirection: contactMethodStyle.flexDirection,
        alignItems: contactMethodStyle.alignItems,
        textAlign: contactMethodStyle.textAlign
    } : 'N/A');

    // Report errors
    console.log('\n=== Console Errors ===');
    if (consoleErrors.length === 0) {
        console.log('No console errors detected!');
    } else {
        consoleErrors.forEach(err => console.log('ERROR:', err));
    }

    await browser.close();
})();
