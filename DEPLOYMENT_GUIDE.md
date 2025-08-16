# Sanjay Settibathula - Personal Portfolio Deployment Guide

## 🚀 Quick Overview
This is a modern, interactive portfolio website built with React, Three.js, and Tailwind CSS, featuring 3D animations and responsive design.

## ✅ Recent Updates Completed
1. **Updated Project GitHub Links**:
   - Project 1 (Hotel Booking): https://github.com/sanjaykumarsettibathula/hotel
   - Project 2 (E-Commerce): https://github.com/sanjaykumarsettibathula/Ecommerce_website  
   - Project 3 (Reverse Video): https://github.com/sanjaykumarsettibathula/reverse-video

2. **Cleaned Up Testimonials Section**:
   - Removed Feedbacks component and all related files
   - Cleaned up unused imports and assets
   - Removed testimonial images

3. **Optimized Project Structure**:
   - Service cards now properly centered
   - Removed unused imports and components
   - Build-ready and deployment optimized

## 📋 Deployment Options

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel

# Follow the prompts to deploy
```

### Option 2: Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages
1. Push your code to GitHub repository
2. Go to repository Settings → Pages
3. Set source to GitHub Actions
4. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 🔧 Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📧 Email Configuration (Optional)
To enable the contact form:
1. Create account at EmailJS.com
2. Create `.env.local` file:
```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id_here
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
```

## 🎨 Customization Guide

### Adjust 3D Computer Position
In `src/components/canvas/Computers.jsx`:
```jsx
<primitive
  object={computer.scene}
  scale={0.75}              // Size: increase for bigger
  position={[0, -3.25, -1.5]} // [x, y, z]: x=left/right, y=up/down, z=forward/back
  rotation={[-0.01, -0.2, -0.1]} // [x, y, z] rotation in radians
/>
```

### Service Cards Positioning
Already centered in `src/components/About.jsx` using Flexbox layout.

### 3D Globe Animation
Located in `src/components/canvas/Earth.jsx` - automatically rotates in Contact section.

## 📱 Features
- ✅ Fully responsive design
- ✅ Interactive 3D models (Computer, Earth globe)
- ✅ Smooth animations with Framer Motion & GSAP
- ✅ Modern UI with Tailwind CSS
- ✅ Contact form with EmailJS integration
- ✅ Mobile-optimized experience
- ✅ Clean, professional portfolio sections

## 🌟 Performance Notes
- Build size: ~1.3MB (normal for 3D portfolio)
- Images optimized and compressed
- Lazy loading implemented
- Mobile-responsive 3D models

Your portfolio is now deployment-ready! 🎉
