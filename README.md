# BootFete 2K26 - Quantum Computing Event Website

A stunning, modern event registration website with Quantum Computing theme, featuring full-screen section transitions, particle animations, and a cyberpunk purple/violet color scheme.

## 🚀 Features

- **Full-screen vertical slider** for event showcase (like GATEWAYS)
- **Quantum particle animations** in the background
- **Monochrome cyberpunk theme** with purple/violet accents
- **Smooth GSAP animations** for page transitions
- **Admin dashboard** for event and background management
- **Responsive design** for all devices

## 🎯 Events

| Theme Name | Original Event |
|------------|----------------|
| AdXpress | AdZap |
| ErrorFlux | Debugging |
| EntangleX | Connections |
| Q-Interface | Web Design |
| Quanta Talks | Paper Presentation |
| WaveX | Quiz |
| Quanta Paradox | Meme Creation |
| Heisenberg | IT Manager |

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Vanilla CSS with Custom Properties
- **Animations**: GSAP
- **Routing**: React Router v6
- **Backend**: Node.js + Express
- **Database**: MongoDB

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB (optional, works without it)

### Setup

1. **Install client dependencies**
```bash
cd client
npm install
```

2. **Install server dependencies**
```bash
cd server
npm install
```

### Running the Application

1. **Start MongoDB** (if using database)
```bash
mongod
```

2. **Start the backend server**
```bash
cd server
npm start
```
Server runs on `http://localhost:3001`

3. **Start the frontend**
```bash
cd client
npm run dev
```
Client runs on `http://localhost:5173`

## 🔐 Admin Access

- URL: `/admin`
- Password: `bootfete2k26`

## 📁 Project Structure

```
bootfete-2k26/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── styles/         # CSS files
│   └── public/             # Static assets
│
└── server/                 # Express Backend
    ├── models/             # Mongoose models
    ├── routes/             # API routes
    └── server.js           # Entry point
```

## 🎨 Color Scheme

```css
/* Cyberpunk Purple/Violet */
--accent-primary: #a855f7;    /* Violet */
--accent-secondary: #c084fc;  /* Light Purple */
--accent-tertiary: #7c3aed;   /* Deep Purple */
--accent-glow: #d946ef;       /* Magenta Pink */
```

## 📝 Notes

- Register button redirects to: `http://localhost:5000/register/bootfete-2k26-tB473StC`
- The app works with or without MongoDB connection
- Default events are loaded if database is empty or unavailable

## 📄 License

MIT License - BootFete 2K26
