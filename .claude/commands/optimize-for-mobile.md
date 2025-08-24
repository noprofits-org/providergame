# Optimize for Mobile

Analyzes and optimizes vanilla JavaScript projects for mobile compatibility, fixing common mobile-specific CSS and JavaScript issues like hover effects, touch events, and responsive design problems.

## Usage

```bash
/optimize-for-mobile [options]
```

## Options

- `--target <path>` - File or directory to optimize (defaults to current directory)
- `--fix` - Automatically apply fixes (otherwise just report issues)
- `--viewport-width <number>` - Target mobile viewport width for optimization (default: 375)

## Examples

```bash
# Analyze current directory for mobile issues
/optimize-for-mobile

# Analyze and automatically fix issues
/optimize-for-mobile --fix

# Target specific directory
/optimize-for-mobile --target=src/ --fix

# Use custom mobile viewport width
/optimize-for-mobile --viewport-width=320 --fix
```

## What It Checks

### High Priority Issues
- **Missing viewport meta tag**: Ensures HTML has proper `<meta name="viewport">` tag
- **Horizontal scroll triggers**: Detects elements that might cause horizontal scrolling
- **Touch targets too small**: Finds interactive elements smaller than 44x44px
- **Mouse-only event listeners**: Detects JavaScript that only handles mouse events

### Medium Priority Issues  
- **Hover without media queries**: Detects CSS hover effects that will cause issues on mobile
- **Fixed pixel font sizes**: Finds non-responsive typography that won't scale
- **JavaScript hover handlers**: Finds mouseover/mouseout events without touch equivalents
- **Dense layouts**: Identifies spacing that might be too tight for touch interfaces

### Low Priority Issues
- **Missing mobile breakpoints**: Checks for mobile-specific media queries
- **Desktop-specific cursors**: Detects cursor styles that don't work on mobile
- **Mouse-specific JavaScript**: Finds code that assumes mouse interaction
- **Performance-heavy animations**: Identifies animations that might lag on mobile

## Auto-Fix Examples

### CSS Hover Effects
**Before:**
```css
.button:hover {
  background: blue;
  transform: scale(1.1);
}
```

**After:**
```css
.button {
  transition: all 0.2s ease;
}

@media (hover: hover) {
  .button:hover {
    background: blue;
    transform: scale(1.1);
  }
}

.button:active {
  background: blue;
  transform: scale(1.1);
}
```

### JavaScript Event Handlers
**Before:**
```javascript
element.addEventListener('mouseover', showTooltip);
element.addEventListener('mouseout', hideTooltip);
```

**After:**
```javascript
// Touch-friendly event handling
if ('ontouchstart' in window) {
  // Touch device
  element.addEventListener('touchstart', showTooltip);
  element.addEventListener('touchend', hideTooltip);
} else {
  // Mouse device
  element.addEventListener('mouseover', showTooltip);
  element.addEventListener('mouseout', hideTooltip);
}

// Or use pointer events for universal support
element.addEventListener('pointerenter', showTooltip);
element.addEventListener('pointerleave', hideTooltip);
```

### Viewport Meta Tag
**Before:**
```html
<head>
  <title>My App</title>
</head>
```

**After:**
```html
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My App</title>
</head>
```

### Touch Event Support
**Before:**
```javascript
document.addEventListener('click', handleClick);
```

**After:**
```javascript
// Better touch support
document.addEventListener('click', handleClick);
document.addEventListener('touchend', function(e) {
  e.preventDefault(); // Prevent ghost clicks
  handleClick(e);
});
```

### Mobile-First Responsive Design
**Before:**
```css
.container { width: 1200px; padding: 40px; }
```

**After:**
```css
/* Mobile first */
.container { 
  width: 100%; 
  padding: 16px; 
  box-sizing: border-box;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container { padding: 24px; }
}

/* Desktop and up */  
@media (min-width: 1024px) {
  .container { 
    max-width: 1200px; 
    padding: 40px;
    margin: 0 auto;
  }
}
```

## JavaScript Mobile Patterns Applied

### Touch Event Detection
```javascript
// Detect touch capability
const isTouchDevice = 'ontouchstart' in window || 
  navigator.maxTouchPoints > 0 ||
  navigator.msMaxTouchPoints > 0;

// Apply touch-specific behavior
if (isTouchDevice) {
  // Touch-specific code
  document.body.classList.add('touch-device');
} else {
  // Mouse-specific code
  document.body.classList.add('no-touch');
}
```

### Prevent Zoom on Input Focus
```javascript
// Prevent zoom on input focus (iOS Safari)
const inputs = document.querySelectorAll('input, select, textarea');
inputs.forEach(input => {
  input.addEventListener('focus', function() {
    const viewport = document.querySelector('meta[name="viewport"]');
    viewport.setAttribute('content', 
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0'
    );
  });
  
  input.addEventListener('blur', function() {
    const viewport = document.querySelector('meta[name="viewport"]');
    viewport.setAttribute('content', 
      'width=device-width, initial-scale=1.0'
    );
  });
});
```

### Debounced Resize Handler
```javascript
// Mobile-friendly resize handling
let resizeTimeout;
function handleResize() {
  // Resize logic here
}

window.addEventListener('resize', function() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(handleResize, 250);
});
```

### Safe Scroll Detection
```javascript
// Throttled scroll for better mobile performance
let isScrolling = false;

function handleScroll() {
  // Scroll logic here
  isScrolling = false;
}

window.addEventListener('scroll', function() {
  if (!isScrolling) {
    requestAnimationFrame(handleScroll);
    isScrolling = true;
  }
});
```

## CSS Mobile Patterns Applied

### Touch-Friendly Buttons
```css
.btn {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 16px;
  border: none;
  border-radius: 4px;
  font-size: 16px; /* Prevents zoom on iOS */
  touch-action: manipulation; /* Improves touch response */
}
```

### Mobile-Safe Animations
```css
.animated-element {
  /* Use transform and opacity for better performance */
  transition: transform 0.3s ease, opacity 0.3s ease;
}

/* Reduce animations for users who prefer less motion */
@media (prefers-reduced-motion: reduce) {
  .animated-element {
    transition: none;
  }
}
```

### Responsive Images
```css
img {
  max-width: 100%;
  height: auto;
}

/* High-DPI displays */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .logo {
    background-image: url('logo@2x.png');
    background-size: contain;
  }
}
```

## Output Format

The command provides a detailed report including:

- **Summary**: Total files scanned, issues found by priority level, fixes applied
- **CSS Issues**: Hover states, responsive design problems, touch targets
- **JavaScript Issues**: Mouse-only events, performance problems, missing touch support
- **HTML Issues**: Missing viewport tags, accessibility problems
- **Recommendations**: Mobile-first patterns and best practices
- **Performance Notes**: JavaScript optimizations for mobile devices

## File Types Supported

- `.html`, `.htm`
- `.css`
- `.js` (vanilla JavaScript)
- `.json` (for package.json mobile config suggestions)

## Mobile JavaScript Best Practices

### Event Delegation for Touch
```javascript
// Efficient event handling for dynamic content
document.addEventListener('click', function(e) {
  if (e.target.matches('.mobile-button')) {
    // Handle button click
    e.preventDefault(); // Prevent double-tap zoom
  }
});
```

### Orientation Change Handling
```javascript
window.addEventListener('orientationchange', function() {
  // Small delay to ensure viewport has updated
  setTimeout(function() {
    // Recalculate layouts, etc.
  }, 100);
});
```

### Network-Aware Loading
```javascript
// Check connection type for mobile optimization
if ('connection' in navigator) {
  const connection = navigator.connection;
  if (connection.effectiveType === '2g' || connection.saveData) {
    // Load minimal resources for slow connections
    document.body.classList.add('slow-connection');
  }
}
```