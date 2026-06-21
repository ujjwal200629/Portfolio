# Ujjwal Dwivedi - Personal Portfolio

A world-class, premium personal portfolio website built with React, Vite, and Vanilla CSS. Designed to feel like a fusion of modern enterprise software and luxury consulting firms.

## Features

- **Modern Luxury Design:** Minimalist layouts with perfect spacing, glassmorphism, and a dark theme focus.
- **Dynamic Animations:** Scroll reveals, custom cursor, magnetic buttons, and interactive particle backgrounds.
- **Responsive Layout:** Perfectly optimized for desktop, tablet, and mobile.
- **Contact Integration:** Secure, serverless email delivery using Web3Forms with built-in validation and spam protection.
- **High Performance:** Lightweight, optimized React components utilizing Vite for lightning-fast builds.

## Technologies Used

- **Framework:** React 19 + Vite
- **Styling:** Vanilla CSS (CSS Variables, Flexbox, CSS Grid)
- **Icons:** Lucide React
- **API:** Web3Forms (for serverless form handling)

## Folder Structure

```
portfolio/
├── public/                 # Static assets (images, resumes, etc.)
├── src/
│   ├── components/         # Reusable React components (Hero, Navbar, Contact, etc.)
│   ├── assets/             # Project-specific internal assets
│   ├── index.css           # Global design system & theme variables
│   ├── App.jsx             # Main application layout
│   └── main.jsx            # React entry point
├── .env                    # Environment variables (do not commit to Git)
├── package.json            # Project dependencies and scripts
└── vite.config.js          # Vite configuration
```

## Local Development Setup

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your Web3Forms access key:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_actual_key_here
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *The site will be available at http://localhost:5174/ (or another specified local port).*

## Build Instructions

To generate a production-ready build:
```bash
npm run build
```
The optimized files will be outputted to the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

## Deployment Instructions

For complete step-by-step deployment instructions for Vercel and GitHub, please refer to the [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) included in this repository.

## Screenshots

*(Insert screenshots of your application here)*

## License

This project is open-source and available under the MIT License.
