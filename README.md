# Portfolio Website

A modern, professional portfolio website built with React, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Clean, minimal interface optimized for recruiters
- **Smooth Animations**: Framer Motion powered micro-interactions
- **3D Elements**: Lightweight Three.js integration
- **Responsive**: Mobile-first design approach
- **Performance**: Optimized for fast loading

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with React Three Fiber
- **Build Tool**: Vite

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx    # Fixed navigation bar
│   ├── Hero.jsx         # Hero section with 3D element
│   ├── Skills.jsx       # Skills showcase
│   ├── Projects.jsx     # Project portfolio
│   ├── Achievements.jsx # Achievements grid
│   └── Contact.jsx      # Contact information
├── App.jsx              # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Customization

1. **Personal Information**: Update name, bio, and contact details in components
2. **Projects**: Modify the projects array in `Projects.jsx`
3. **Skills**: Update skill categories in `Skills.jsx`
4. **Achievements**: Customize achievements in `Achievements.jsx`
5. **Colors**: Adjust the color palette in `tailwind.config.js`

## Performance Optimizations

- Lazy loading for 3D components
- Optimized animations with `will-change` properties
- Minimal bundle size with tree shaking
- Responsive images and assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
