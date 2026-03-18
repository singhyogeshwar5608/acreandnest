# Walden Living - Website Clone

A pixel-perfect React + Tailwind CSS clone of the Walden Living website (https://www.waldenliving.in/), showcasing sustainable living experiences in Coorg, India.

## 🌿 Project Overview

This project is a complete frontend recreation of the Walden Living website, built with modern web technologies and featuring:

- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Smooth Animations**: Scroll-based animations and transitions
- **Component Architecture**: Clean, reusable React components
- **Tailwind CSS**: Utility-first styling matching the original design
- **Performance Optimized**: Fast loading and smooth interactions

## 🚀 Tech Stack

- **React 18.2** - UI library
- **Vite 5.0** - Build tool and dev server
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **React Router 6.20** - Client-side routing
- **PostCSS & Autoprefixer** - CSS processing

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
walden-living-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with mobile menu
│   │   ├── Hero.jsx            # Hero section with scroll animation
│   │   ├── About.jsx           # About section with image grid
│   │   ├── Values.jsx          # Values/harmony section
│   │   ├── Sustainability.jsx  # Sustainability content section
│   │   ├── Wellness.jsx        # Wellness programs section
│   │   ├── Experiences.jsx     # Blog/experiences cards
│   │   └── Footer.jsx          # Footer with contact info
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles and Tailwind imports
├── index.html                  # HTML template
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── package.json               # Dependencies and scripts
```

## 🎨 Design Features

### Color Palette
- **Sage Green**: Primary brand color (`#6f7a62` and variations)
- **Cream/Beige**: Background and text (`#f9f7f4` and variations)
- Custom color scales defined in Tailwind config

### Typography
- **Headings**: Cormorant Garamond (serif)
- **Body Text**: Montserrat (sans-serif)
- Responsive font sizes with custom display and hero sizes

### Key Layout Decisions

1. **Header Component**
   - Fixed positioning with transparent background
   - Transitions to solid background on scroll
   - Mobile hamburger menu for responsive navigation
   - Smooth color transitions on hover

2. **Hero Section**
   - Full viewport height with background image
   - Scale and opacity animations based on scroll position
   - Centered text overlay with gradient backdrop
   - Animated scroll indicator

3. **About Section**
   - Two-column layout (text + images)
   - Staggered image grid with hover effects
   - Intersection Observer for fade-in animations
   - Quote card integrated into image grid

4. **Values Section**
   - Three-column grid layout
   - Alternating image and text cards
   - Responsive stacking on mobile

5. **Sustainability Section**
   - Centered content with max-width container
   - Two-column text layout within colored card
   - Call-to-action button

6. **Wellness Section**
   - Icon-based feature grid
   - Detailed program listings in expandable card
   - Centered layout with consistent spacing

7. **Experiences Section**
   - Three-column blog card grid
   - Hover effects on images and titles
   - Category labels and metadata
   - Responsive card layout

8. **Footer**
   - Four-column grid with company info, links, and contact
   - Social media icons
   - Fixed WhatsApp button (bottom-right)
   - Responsive column stacking

### Animations

- **Scroll-based**: Hero image scale and opacity
- **Intersection Observer**: Fade-in and slide-up effects for sections
- **Hover Effects**: Image zoom, color transitions
- **Staggered Delays**: Sequential animations for grid items

## 📱 Responsive Breakpoints

- **sm**: 640px (small tablets)
- **md**: 768px (tablets)
- **lg**: 1024px (laptops)
- **xl**: 1280px (desktops)
- **2xl**: 1536px (large screens)

## 🖼️ Image Sources

Images are sourced from Unsplash with appropriate licensing. In production, replace with actual Walden Living assets.

## 🔧 Customization

### Updating Colors
Edit `tailwind.config.js` to modify the color palette:
```javascript
colors: {
  sage: { ... },
  cream: { ... }
}
```

### Modifying Content
Update component files in `src/components/` to change text, images, or layout.

### Adding New Sections
1. Create new component in `src/components/`
2. Import and add to `src/App.jsx`
3. Follow existing animation patterns

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- All animations use CSS transitions and transforms for optimal performance
- Images lazy-load for better initial page load
- Intersection Observer API used for scroll-triggered animations
- Mobile-first responsive design approach
- Semantic HTML for accessibility

## 🤝 Contributing

This is a demonstration project. For the actual Walden Living website, visit https://www.waldenliving.in/

## 📄 License

This project is for educational and demonstration purposes only.

---

Built with ❤️ using React and Tailwind CSS
