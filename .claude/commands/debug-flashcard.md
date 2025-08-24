# Debug Flashcard Issues

Analyze flashcard app functionality with specific focus on card flipping, content display, and state management issues.

## Usage

```bash
/debug-flashcard [options]
```

## Options

- `--focus <issue>` - Target specific issue: flip, content, state, css, events
- `--verbose` - Show detailed debugging information
- `--fix` - Attempt to auto-fix common issues

## Examples

```bash
# General flashcard debugging
/debug-flashcard

# Focus on card flip animation issues
/debug-flashcard --focus=flip

# Debug content display problems
/debug-flashcard --focus=content --verbose

# Auto-fix common issues
/debug-flashcard --fix
```

## Flashcard-Specific Checks

### Card Flip Animation Issues
- **CSS Transform Problems**: Check if card flip uses proper 3D transforms
- **Timing Issues**: Verify transition timing doesn't cause content flash
- **Z-index Stacking**: Ensure front/back faces display correctly
- **Backface Visibility**: Check if `backface-visibility: hidden` is properly set
- **Perspective Issues**: Verify parent container has proper perspective

### Content Display Problems  
- **DOM Content Switching**: Check if front/back content is properly toggled
- **Data Binding Issues**: Verify flashcard data is correctly loaded and displayed
- **Template Rendering**: Check if front/back templates render different content
- **State Management**: Verify flip state correctly controls content visibility
- **Mirror Image Issue**: Detect if content is accidentally mirrored/duplicated

### Event Handler Issues
- **Click Event Binding**: Check if flip events are properly attached
- **Touch Event Support**: Verify mobile touch events work correctly  
- **Event Propagation**: Check for event bubbling issues
- **Double-Click Prevention**: Ensure rapid clicks don't break flip state
- **Keyboard Support**: Verify spacebar/enter key flip functionality

## Specific Debugging Prompts

### For Mirror Image Issue
```
ISSUE DETECTED: Card shows mirror/duplicate content instead of back content

Please check:
1. Is the card flip animation showing the same DOM element twice?
2. Are you toggling CSS classes correctly for front/back display?
3. Is the back content properly defined in your data structure?
4. Are you accidentally cloning the front content instead of showing back?
5. Check if transform3d is creating visual duplicates

Example proper structure:
- Front: Question/Term
- Back: Answer/Definition (DIFFERENT content)
```

### For CSS Transform Issues
```
ISSUE DETECTED: Card flip animation not working properly

Check CSS for:
1. Parent container needs: perspective: 1000px
2. Card needs: transform-style: preserve-3d
3. Front face: rotateY(0deg)
4. Back face: rotateY(180deg) 
5. Both faces need: backface-visibility: hidden
6. Transition timing: transition: transform 0.6s ease-in-out
```

### For Content Not Switching
```
ISSUE DETECTED: Card flips but shows same content on both sides

Check JavaScript for:
1. Are you toggling a 'flipped' class correctly?
2. Does your CSS hide/show different content based on flip state?
3. Is the back content actually different from front content?
4. Are event listeners properly updating the card state?
5. Check if data.question !== data.answer
```

## Auto-Fix Patterns

### CSS Flip Animation Fix
```css
.flashcard-container {
  perspective: 1000px;
  width: 300px;
  height: 200px;
}

.flashcard {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s ease-in-out;
}

.flashcard.flipped {
  transform: rotateY(180deg);
}

.flashcard-front,
.flashcard-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.flashcard-back {
  transform: rotateY(180deg);
}
```

### JavaScript Flip Handler Fix
```javascript
function flipCard(cardElement) {
  // Toggle flip state
  cardElement.classList.toggle('flipped');
  
  // Update content if needed
  const isFlipped = cardElement.classList.contains('flipped');
  const frontContent = cardElement.querySelector('.flashcard-front');
  const backContent = cardElement.querySelector('.flashcard-back');
  
  // Ensure different content is shown
  if (isFlipped) {
    console.log('Showing back:', backContent.textContent);
  } else {
    console.log('Showing front:', frontContent.textContent);
  }
}

// Event listener
document.addEventListener('click', function(e) {
  const flashcard = e.target.closest('.flashcard');
  if (flashcard) {
    flipCard(flashcard);
  }
});
```

### Data Structure Validation
```javascript
function validateFlashcardData(cards) {
  cards.forEach((card, index) => {
    if (!card.question || !card.answer) {
      console.error(`Card ${index}: Missing question or answer`);
    }
    if (card.question === card.answer) {
      console.warn(`Card ${index}: Front and back content are identical`);
    }
    if (typeof card.question !== 'string' || typeof card.answer !== 'string') {
      console.error(`Card ${index}: Question and answer must be strings`);
    }
  });
}
```

## Debug Process for Flashcard Issues

### Step 1: Inspect Current State
```bash
1. Open browser dev tools
2. Check console for JavaScript errors
3. Inspect card HTML structure in Elements tab
4. Verify CSS classes are toggling on click
5. Check if front/back content actually differs
```

### Step 2: Test Animation
```bash
1. Click card and watch CSS transforms in dev tools
2. Check if 'flipped' class is added/removed
3. Verify transform: rotateY values change
4. Test animation timing and smoothness
5. Check for any CSS conflicts
```

### Step 3: Validate Content
```bash
1. Console.log the card data structure
2. Verify question !== answer for each card
3. Check if DOM content actually changes
4. Test with simple text first, then complex content
5. Ensure no duplicate content rendering
```

### Step 4: Event Testing
```bash
1. Test click events work on different parts of card
2. Check mobile touch events
3. Verify keyboard navigation (spacebar/enter)
4. Test rapid clicking doesn't break state
5. Check event listener attachment
```

## Common Flashcard Bugs & Fixes

### Mirror Image Issue
**Cause**: Same content rendered on both sides
**Fix**: Ensure front shows `card.question`, back shows `card.answer`

### Flip Animation Broken  
**Cause**: Missing CSS perspective or transform-style
**Fix**: Add proper 3D CSS transforms to parent and card

### Content Not Changing
**Cause**: CSS not hiding/showing different content
**Fix**: Use `backface-visibility: hidden` and proper positioning

### Events Not Working
**Cause**: Event listeners not attached or conflicting
**Fix**: Use event delegation and prevent event bubbling

### Performance Issues
**Cause**: Heavy animations or inefficient DOM updates  
**Fix**: Use CSS transforms instead of changing layout properties

## Output Format

```
FLASHCARD DEBUG REPORT
=====================

Issues Found: 3
- Card flip shows duplicate content (HIGH)
- Missing backface-visibility CSS (MEDIUM)  
- Touch events not working on mobile (LOW)

Fixes Applied:
✓ Added proper CSS transform structure
✓ Fixed content switching logic
✓ Added touch event support

Test Results:
✓ Card flips smoothly
✓ Front shows question, back shows answer
✓ Works on mobile and desktop
✓ No console errors

Next Steps:
- Test with multiple cards
- Verify Firebase data loading
- Check responsive design
```