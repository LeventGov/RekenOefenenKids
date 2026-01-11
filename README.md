# 🧮 Reken Oefenen Kids

A fun, interactive math practice web app designed for children. Practice 5 different types of math exercises with a beautiful, child-friendly interface.

## ✨ Features

- **5 Exercise Types**
  - 📦 **Splitsen** (Number decomposition)
  - ➕ **Optellen** (Addition)
  - ➖ **Aftrekken** (Subtraction)
  - ✖️ **Vermenigvuldigen** (Multiplication)
  - ➗ **Delen** (Division)

- **Customizable Difficulty**
  - Preset difficulty levels (Easy, Medium, Hard)
  - Custom min/max values
  - Custom exercise count

- **Beautiful UI**
  - Modern gradient design
  - Responsive layout (mobile, tablet, desktop)
  - Animated progress tracking
  - Real-time feedback
  - Touch-friendly numpad

- **Detailed Results**
  - Score summary
  - Per-exercise breakdown (correct/incorrect)
  - Statistics grouped by specific numbers
  - Performance feedback

- **Accessibility**
  - WCAG compliant
  - Semantic HTML structure
  - ARIA labels on interactive elements
  - Comic Sans MS for child-friendly readability

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required!

### Usage
1. Open `index.html` in a web browser
2. Select an exercise type
3. Configure difficulty settings
4. Practice exercises with instant feedback
5. Review detailed results

## 📁 Project Structure

```
MathStudyToolChild/
├── index.html              # Exercise selection home page
├── pages/
│   ├── settings.html       # Difficulty configuration
│   ├── game.html           # Main exercise interface
│   └── result.html         # Results and analytics
├── assets/
│   ├── css/
│   │   └── style.css       # Complete styling
│   └── js/
│       ├── index.js        # Home page logic
│       ├── settings.js     # Settings page logic
│       ├── game.js         # Game interface logic
│       └── results.js      # Results page logic
└── README.md
```

## 🛠️ Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients, animations, and responsive design
- **Vanilla JavaScript** - No dependencies required
- **Bootstrap 5** - Responsive grid system via CDN
- **SVG** - Custom graphics for splits visualization

## 🎨 Color Palette

- **Primary Gradient**: Orange (#ff6b35) → Yellow (#ffd93d) → Cyan (#00d4ff)
- **Text Primary**: Dark Navy (#0f2d52)
- **Success**: Green (#1dd1a1)
- **Error**: Red (#ee5a6f)

## 💾 Data Storage

All data is stored in browser's `sessionStorage` for privacy and simplicity.

## 📱 Responsive Design

Optimized for all screen sizes:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (480px - 767px)
- Small Mobile (< 480px)

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Sufficient color contrast
- Keyboard navigation support
- Screen reader friendly

## 🚢 Deployment

Deploy anywhere - no build process required!
- GitHub Pages
- Netlify
- Vercel
- Any static web hosting

---

Made with ❤️ for kids learning math

### 3. Results Screen (pages/result.html)
- **Score Badges**: Percentage, Correct Count, Average Time
- **Feedback Section**: Personalized encouragement based on performance
- **Answer Details**: List of all questions with correct/incorrect status
- **Home Button**: Return to exercise selection

## Technical Details

### Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **State Management**: sessionStorage (no external libraries)
- **Architecture**: Multi-page SPA with client-side routing
- **Styling**: CSS Custom Properties, Flexbox, Responsive Design

### Color Scheme
- Primary: `#667eea` (Purple-blue)
- Secondary: `#764ba2` (Deep purple)
- Accent: `#00b894` (Green)
- Danger: `#ff6b6b` (Red)
- Light: `#f8f9fa` (Off-white)

### Responsive Breakpoints
- **Desktop**: Full width up to 500px max-width
- **Tablet** (≤768px): Adjusted spacing and font sizes
- **Mobile** (≤480px): Optimized touch targets and layout
- **Extra Small** (<360px): Further optimizations

### Font
- Primary: Comic Sans MS (child-friendly)
- Secondary: Arial (fallback)

## Game Flow

1. **Start** → User selects exercise type on home screen
2. **Configure** → User sets min/max values and question count
3. **Play** → User sees exercises one by one and answers with numpad
4. **Feedback** → Wrong answers show correct answer; right answers move to next
5. **Results** → Stats displayed with personalized feedback
6. **Restart** → Return to home and choose new exercise

## Exercise Types

### Splits (Splitsen)
Visual representation of splitting a number into two parts using circles and lines.
- Example: 10 split into 6 and ? → Answer: 4
- Uses SVG for visual representation

### Addition (Optellen)
Simple addition exercises.
- Example: 7 + 5 = ?
- Answer: 12

### Subtraction (Aftrekken)
Subtraction with numbers ensuring positive results.
- Example: 15 − 8 = ?
- Answer: 7

### Multiplication (Vermenigvuldigen)
Multiplication exercises.
- Example: 6 × 7 = ?
- Answer: 42

### Division (Delen)
Division with whole number results.
- Example: 24 ÷ 4 = ?
- Answer: 6

## Data Flow

### sessionStorage Keys
- `exerciseSettings`: Stores user's selected exercise type and configuration
  ```json
  {
    "type": "plus",
    "min": 1,
    "max": 20,
    "count": 10
  }
  ```

- `exerciseResults`: Stores all answers and timing data
  ```json
  {
    "settings": {...},
    "answers": [...],
    "totalTime": 45
  }
  ```

## Styling Highlights

### Professional Design
- Gradient backgrounds (primary to secondary)
- Consistent spacing using CSS custom properties
- Smooth animations and transitions
- Box shadows for depth
- Rounded corners for friendliness

### Responsive Features
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly button sizes
- Proper scaling on all devices
- No horizontal scrolling on mobile

### Child-Friendly Elements
- Large, colorful cards
- Emoji icons for exercise types
- Encouraging feedback messages
- Colorful progress bars
- Smooth, non-jarring animations

## Code Quality

### JavaScript Organization
- Modular functions for each exercise type
- Clear separation of concerns (game.js vs results.js)
- Proper error handling
- Time tracking for each question
- Answer validation

### CSS Best Practices
- CSS Variables for theme colors
- Semantic class naming
- Mobile-first responsive design
- Reusable utility classes
- No duplicate styles

### HTML Structure
- Semantic HTML5 elements
- Proper accessibility attributes
- Meta tags for mobile devices
- Clear heading hierarchy

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires JavaScript enabled
- SVG support required (for splits visualization)

## Performance Considerations

- No external dependencies (lightweight)
- Single CSS file for all pages
- Minimal JavaScript (vanilla)
- Efficient DOM manipulation
- sessionStorage for state (no server needed)

## Future Enhancements

- Audio feedback for correct/incorrect answers
- Difficulty levels (easy, medium, hard)
- Daily challenges and streaks
- Parent/teacher dashboard for tracking progress
- More exercise types (fractions, decimals)
- Leaderboard/achievements system
- Offline support with service workers

## Setup Instructions

1. Extract all files to a directory
2. Ensure folder structure matches the overview above
3. Open index.html in a modern web browser
4. No server required (works with file:// protocol)

## Notes

- All data is stored locally in sessionStorage (clears when browser closes)
- No internet connection required
- No tracking or data collection
- Mobile-optimized for tablet and smartphone use
- Tested on devices from 320px to 2560px width

---

**Created**: 2024
**Language**: Dutch (Fully in Dutch for child learning)
**Target Age**: 6-12 years old
