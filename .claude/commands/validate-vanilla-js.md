# Validate Vanilla JS

Audit the current project to ensure it uses only vanilla JavaScript with no frameworks, TypeScript, or build tools.

## Validation Checklist:

### File Structure
- ✅ Only `.html`, `.css`, and `.js` files (no `.ts`, `.jsx`, `.vue`, etc.)
- ✅ No `package.json` with framework dependencies
- ✅ No build configuration files (webpack, vite, etc.)
- ✅ No node_modules folder

### JavaScript Code
- ✅ Uses `document.querySelector()` and native DOM methods
- ✅ Event listeners with `addEventListener()`
- ✅ Native `fetch()` for HTTP requests (if any)
- ✅ ES6+ features that work directly in browsers
- ✅ No JSX syntax or template literals that require compilation
- ✅ No TypeScript type annotations

### Import/Export (if used)
- ✅ Uses ES6 modules that work natively in browsers
- ✅ No require() statements
- ✅ No import statements that need bundling
- ✅ Proper relative paths for local modules

### CSS
- ✅ Native CSS animations and transitions
- ✅ No SCSS/SASS that requires compilation
- ✅ CSS custom properties (variables) if needed
- ✅ Flexbox/Grid for layouts

### HTML
- ✅ Standard HTML5 structure
- ✅ No template engine syntax
- ✅ Proper semantic markup

## Actions to Take:
1. Scan all files and identify non-vanilla elements
2. Refactor any framework-specific code to vanilla JS
3. Remove unnecessary dependencies or build tools
4. Ensure code runs directly in browser without compilation
5. Test that all interactive elements work with native JS

## Red Flags to Fix:
- Any mention of React, Vue, Angular, TypeScript
- Import statements from npm packages
- Build scripts or compilation steps
- Framework-specific syntax or patterns

Report back with specific files/lines that need refactoring.