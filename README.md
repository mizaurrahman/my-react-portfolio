# Modern Portfolio Website

A beautiful, responsive portfolio website built with React and Vite, inspired by modern design principles.

## Features

- 🎨 Modern and clean UI design
- 📱 Fully responsive layout
- ⚡ Fast performance with Vite
- 🎭 Smooth animations and transitions
- 🧭 Smooth scrolling navigation
- 📧 Contact form
- 🎯 Multiple sections: Hero, About, Services, Resume, Skills, Testimonials, Contact

## Tech Stack

- **React** - UI Library
- **Vite** - Build Tool
- **React Icons** - Icon Library
- **React Scroll** - Smooth Scrolling

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build files will be in the `dist` directory.

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update your name in the hero title
   - Modify the roles array with your job titles
   - Update location and social media links

2. **About Section** (`src/components/About.jsx`):
   - Add your personal information (name, email, location)
   - Update the about text with your bio
   - Modify stats if needed

3. **Services Section** (`src/components/Services.jsx`):
   - Update or add your services
   - Customize descriptions

4. **Resume Section** (`src/components/Resume.jsx`):
   - Add your work experience
   - Update education history
   - List your certifications

5. **Skills Section** (`src/components/Skills.jsx`):
   - Update your technical skills
   - Adjust strength percentages

6. **Testimonials Section** (`src/components/Testimonials.jsx`):
   - Add testimonials from clients or colleagues

7. **Contact Section** (`src/components/Contact.jsx`):
   - Update contact information
   - Configure form submission (currently shows alert)

### Color Scheme

The primary gradient uses:
- Primary: `#667eea` (purple-blue)
- Secondary: `#764ba2` (purple)
- Accent: `#ffd700` (gold)

Update these in the CSS files to match your brand colors.

### Fonts

Currently using **Inter** from Google Fonts. You can change this in `src/index.css`.

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx & Header.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── About.jsx & About.css
│   │   ├── Services.jsx & Services.css
│   │   ├── Resume.jsx & Resume.css
│   │   ├── Skills.jsx & Skills.css
│   │   ├── Testimonials.jsx & Testimonials.css
│   │   └── Contact.jsx & Contact.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify](https://app.netlify.com/drop)

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

## License

MIT License - feel free to use this template for your own portfolio!

## Credits

Design inspired by modern portfolio websites and best UI/UX practices.

---

Made with ❤️ and React
