# 🚀 Riya Jagani - Portfolio Website

> **Ultra-premium, gravity-defying portfolio with cinematic animations and buttery-smooth transitions**

A stunning personal portfolio website showcasing Computer Engineering expertise, Machine Learning projects, and Full-Stack development skills. Built with the simplest tech stack but delivering maximum visual impact.

![Portfolio Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![Tech Stack](https://img.shields.io/badge/Stack-Vanilla%20JS%20%2B%20Express-blue)
![Animations](https://img.shields.io/badge/Animations-GSAP%20%2B%20Three.js-purple)

## ✨ Features

### 🎨 **Premium UI/UX**
- **Dark-mode first** design with electric blue, violet, and cyan accents
- **Glassmorphism** effects with subtle neon glows
- **Floating elements** with depth and parallax
- **Custom cursor** with magnetic button interactions
- **Smooth inertia scrolling** powered by Lenis

### 🎬 **Cinematic Animations**
- Page transitions using GSAP timelines
- Scroll-triggered animations for all sections
- Mouse-based parallax on cards
- Hover tilt effects on project cards
- Staggered reveal animations
- Counter animations for achievements
- Shimmer effects on hover

### 🌌 **3D Background**
- Interactive Three.js particle system
- Mouse-responsive particle movement
- Subtle rotation and depth effects

### 📱 **Fully Responsive**
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-optimized interactions

### 🔧 **Backend Integration**
- Express.js REST API
- MongoDB database for contact submissions
- Form validation and error handling
- CORS enabled for cross-origin requests

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Custom properties, animations, glassmorphism
- **Vanilla JavaScript** - No frameworks, pure performance
- **Tailwind CSS** (CDN) - Utility classes
- **GSAP** - Professional-grade animations
- **Lenis** - Smooth scrolling
- **Three.js** - 3D particle background

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Express Validator** - Input validation
- **Helmet** - Security headers
- **Morgan** - Request logging
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
portfolio-website/
├── index.html              # Main HTML file
├── styles.css              # Premium CSS with animations
├── script.js               # JavaScript with GSAP & Three.js
├── backend/
│   ├── server.js           # Express server
│   ├── package.json        # Backend dependencies
│   ├── .env.example        # Environment variables template
│   ├── models/
│   │   └── Contact.js      # MongoDB schema
│   ├── controllers/
│   │   └── contactController.js  # Business logic
│   └── routes/
│       └── contact.js      # API routes
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Modern web browser

### Frontend Setup

1. **Clone or download the project**
   ```bash
   cd "c:/Users/rjaga/OneDrive/Documents/Projects/portfolio website"
   ```

2. **Open `index.html` in a browser**
   - Simply double-click `index.html`, or
   - Use a local server (recommended):
   ```bash
   # Using Python
   python -m http.server 3000
   
   # Using Node.js http-server
   npx http-server -p 3000
   ```

3. **Access the site**
   - Open `http://localhost:3000` in your browser

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example file
   copy .env.example .env
   
   # Edit .env and add your MongoDB URI
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Verify backend is running**
   - Open `http://localhost:5000` in your browser
   - You should see the API welcome message

### MongoDB Setup

1. **Create a MongoDB Atlas account** (free tier available)
   - Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

2. **Create a new cluster**
   - Choose the free tier (M0)
   - Select a region close to you

3. **Create a database user**
   - Go to Database Access
   - Add a new user with password

4. **Whitelist your IP**
   - Go to Network Access
   - Add your IP address (or allow from anywhere for development)

5. **Get connection string**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Add this to your `.env` file

## 🎯 Usage

### Contact Form
The contact form is fully functional and stores submissions in MongoDB:

```javascript
// Frontend automatically sends to:
POST http://localhost:5000/api/contact

// Request body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello Riya!"
}
```

### API Endpoints

#### Public Endpoints
- `POST /api/contact` - Submit contact form

#### Admin Endpoints (add authentication in production)
- `GET /api/contact` - Get all submissions (with pagination)
- `GET /api/contact/:id` - Get single submission
- `PATCH /api/contact/:id` - Update submission status
- `DELETE /api/contact/:id` - Delete submission

### Customization

#### Update Personal Information
Edit `index.html` to update:
- Name and titles
- About section content
- Skills and technologies
- Project details
- Experience and certifications
- Social media links

#### Modify Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --color-primary: #00d9ff;      /* Electric cyan */
    --color-secondary: #8b5cf6;    /* Violet */
    --color-accent: #06b6d4;       /* Cyan */
}
```

#### Add New Projects
Update the `projectData` object in `script.js`:
```javascript
const CONFIG = {
    projectData: {
        4: {  // Add new project
            title: 'Your Project',
            description: '...',
            tech: ['Tech1', 'Tech2'],
            // ... more details
        }
    }
};
```

## 🎨 Design Philosophy

### Visual Excellence
- **No generic colors** - Curated HSL-based palette
- **Modern typography** - Inter & Outfit from Google Fonts
- **Smooth gradients** - Multi-stop gradients for depth
- **Micro-animations** - Every interaction feels alive

### Performance
- **Vanilla JavaScript** - No framework overhead
- **Optimized animations** - GPU-accelerated transforms
- **Lazy loading** - Content loads as you scroll
- **Minimal dependencies** - Only essential libraries

### User Experience
- **Intuitive navigation** - Smooth scroll to sections
- **Clear CTAs** - Prominent call-to-action buttons
- **Responsive design** - Perfect on all devices
- **Accessibility** - Semantic HTML and ARIA labels

## 📦 Deployment

### Frontend Deployment (Vercel/Netlify)

**Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**Netlify:**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy
```

### Backend Deployment (Render/Railway)

**Render:**
1. Create account on [Render](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Set environment variables
5. Deploy!

**Railway:**
1. Create account on [Railway](https://railway.app)
2. Create new project
3. Add MongoDB plugin
4. Deploy from GitHub
5. Add environment variables

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your-production-mongodb-uri
FRONTEND_URL=https://your-frontend-domain.com
```

## 🔒 Security Considerations

### Current Implementation
- ✅ Helmet.js for security headers
- ✅ CORS configuration
- ✅ Input validation with express-validator
- ✅ MongoDB injection protection via Mongoose
- ✅ Environment variables for sensitive data

### Production Recommendations
- 🔐 Add authentication for admin endpoints
- 🔐 Implement rate limiting
- 🔐 Add CSRF protection
- 🔐 Use HTTPS only
- 🔐 Sanitize user inputs
- 🔐 Add request logging and monitoring

## 🎓 Learning Resources

This project demonstrates:
- Modern CSS techniques (glassmorphism, gradients, animations)
- GSAP animation library
- Three.js basics
- Express.js REST API
- MongoDB with Mongoose
- Form validation
- Responsive design
- SEO best practices

## 🤝 Contributing

This is a personal portfolio, but feel free to:
- Report bugs
- Suggest improvements
- Use as inspiration for your own portfolio

## 📄 License

MIT License - Feel free to use this code for your own portfolio!

## 👤 Author

**Riya Jagani**
- Computer Engineering Student @ CHARUSAT
- Machine Learning Engineer
- Full-Stack Developer
- Research Enthusiast

## 🙏 Acknowledgments

- **GSAP** - For incredible animation capabilities
- **Three.js** - For 3D graphics
- **Lenis** - For smooth scrolling
- **MongoDB** - For database solution
- **Express.js** - For backend framework

## 📞 Support

If you have questions or need help:
1. Check the documentation above
2. Review the code comments
3. Test the API endpoints
4. Verify MongoDB connection

---

**Built with ❤️ and lots of ☕**

*Defying gravity, one animation at a time* 🚀
"# riya-jagani-portfolio" 
