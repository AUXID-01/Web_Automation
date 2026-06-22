const {
    open_browser,
    navigate_to_url,
    take_screenshot,
    close_browser,
    scroll
} = require('./src/tools/browser_tools');
const { detect_form_fields } = require('./src/tools/form_detector');
const { fill_form } = require('./src/tools/fill_form');
const logger = require('./src/utils/logger');

async function main() {
    try {
        logger.info('Starting Website Automation Agent Demo');
        
        // 1. Open Browser
        await open_browser();

        // 2. Navigate to URL
        await navigate_to_url('https://ui.shadcn.com/docs/forms/react-hook-form');

        // 3. Scroll to form section
        // We wait a bit to ensure the page loads completely before scrolling
        await new Promise(r => setTimeout(r, 2000));
        await scroll('down', 600);

        // 4. Detect form fields
        const locators = await detect_form_fields();

        // 5. Fill Name
        // 6. Fill Description
        await fill_form(
            locators, 
            "Ayush Kumar Patra", 
            "This form was completed by the Website Automation Agent."
        );

        // 7. Take Screenshot
        // Wait a bit to see the filled form before screenshot
        await new Promise(r => setTimeout(r, 1000));
        await take_screenshot('shadcn_form_filled.png');

        logger.info('Demo completed successfully. You can check the screenshots folder.');
    } catch (error) {
        logger.error('An error occurred during the demo:', error.message);
    } finally {
        // 8. Close Browser
        await close_browser();
    }
}

main();
