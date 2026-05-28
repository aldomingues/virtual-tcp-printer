/**
 * ESC/POS Command Interpreter for Virtual Printer
 * Maps raw printer commands to HTML/CSS
 */

function parseEscPos(text) {
    if (!text) return '';

    // Step 1: Handle block-level commands (Centering, etc)
    // In this simple implementation, we'll split by line and process each
    let lines = text.split('\n');
    let html = '';

    lines.forEach(line => {
        let lineContent = line;
        let classes = [];
        let styles = [];

        // Check for common shorthand commands used in the example
        // !0 -> Double height/width + Bold
        if (lineContent.includes('!0')) {
            styles.push('font-size: 200%', 'font-weight: bold', 'display: block', 'margin: 4mm 0');
            lineContent = lineContent.replace('!0', '');
        }

        // @ -> Reset or Centering (context dependent, usually center in POS)
        if (lineContent.includes('@')) {
            styles.push('text-align: center', 'display: block');
            lineContent = lineContent.replace('@', '');
        }

        // Standard ESC/POS sequences (hex)
        // ESC ! n (Master Select)
        lineContent = lineContent.replace(/\x1B\x21([\x00-\xFF])/g, (match, n) => {
            const code = n.charCodeAt(0);
            if (code & 0x10) styles.push('font-size: 200%'); // Double height
            if (code & 0x20) styles.push('font-width: 200%'); // Double width (approximation)
            if (code & 0x08) styles.push('font-weight: bold');
            return '';
        });

        // Clean up remaining control characters
        lineContent = lineContent
            .replace(/[\x00-\x1F]/g, '')
            .replace(/\x1B[!-~]/g, '')
            .replace(/\x1D[!-~]/g, '');

        if (styles.length > 0) {
            html += `<span style="${styles.join(';')}">${lineContent}</span>\n`;
        } else {
            html += `<span>${lineContent}</span>\n`;
        }
    });

    return html;
}

// Export for use in index.html
if (typeof window !== 'undefined') {
    window.parseEscPos = parseEscPos;
}
