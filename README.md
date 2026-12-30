# Indian Cars 3D Showcase 🚗

An immersive 3D interactive automotive website showcasing Indian and premium cars with VR-like exploration capabilities. Built with Next.js 14, React Three Fiber, and Three.js.

## Features

- **8 Car Models** across 3 categories:
  - **Indian**: Mahindra Thar, Honda City, Maruti Suzuki Brezza
  - **Premium**: Range Rover Velar, Toyota Fortuner
  - **Luxury**: BMW X5, Audi Q7, Mercedes-Benz GLE
- **Interactive 3D Models** - Procedural geometry (no external assets needed)
- **VR-like Exploration** - Orbit controls to rotate, zoom, and pan
- **Auto-rotation** - Cars rotate automatically when idle
- **Camera Shake** - Subtle motion for realism
- **Floating Particles** - Ambient visual effects
- **Detailed Specs Panel** - Price, mileage, engine, power, torque, transmission, fuel type
- **Responsive Design** - Works on desktop and mobile
- **Static Export** - Optimized for Vercel deployment

## Tech Stack

- **Next.js 14** (App Router compatible, static export)
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers (OrbitControls, Stage, Environment, Html, CameraShake, ContactShadows)
- **Three.js** - 3D graphics library
- **Tailwind CSS** - Utility-first styling
- **Vercel** - Deployment platform

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd indian-cars-3d-showcase

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

The static export will be in the `out/` directory.

## Deployment to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Vercel auto-detects Next.js static export
4. Deploy!

**Build Command:** `npm run build`  
**Output Directory:** `out`

## Project Structure

```
├── pages/
│   ├── _app.jsx          # App wrapper with global styles
│   └── index.jsx         # Main page with car grid & modal
├── src/
│   ├── components/
│   │   ├── CarCard.jsx   # Car display card component
│   │   └── CarViewer.jsx # 3D viewer with procedural models
│   └── data/
│       └── cars.js       # Car specifications data
├── styles/
│   └── globals.css       # Tailwind imports & custom styles
├── next.config.js        # Static export config
├── tailwind.config.js    # Custom theme colors
└── package.json
```

## Car Data Format

Each car in `src/data/cars.js` includes:

```javascript
{
  id: 'unique-id',
  brand: 'Brand Name',
  model: 'Model Name',
  price: '₹XX.XX Lakh',
  mileage: 'XX kmpl',
  engine: 'Engine Specs',
  power: 'XXX bhp',
  torque: 'XXX Nm',
  transmission: 'Manual / Automatic',
  fuelType: 'Petrol / Diesel',
  color: 'Color Name',
  category: 'Indian / Premium / Luxury',
  specs: {
    // Detailed specifications
  }
}
```

## Customization

### Adding New Cars

Edit `src/data/cars.js` and add a new car object to the `cars` array.

### Modifying 3D Models

The procedural car geometry is in `src/components/CarViewer.jsx` in the `ProceduralCar` component. Each part (body, roof, wheels, windows, lights, interior, engine) is created with Three.js primitives.

### Styling

Modify `tailwind.config.js` for theme colors:
- `primary` - Dark background
- `secondary` - Card backgrounds  
- `accent` - Highlight color (orange)
- `gold` - Premium accent

## License

MIT License - feel free to use for personal or commercial projects.

## Credits

- 3D Design inspired by [DeLorean Through Time](https://dribbble.com/shots/28023010-DeLorean-Through-Time-3D-Automotive-Website-Design-Animation) on Dribbble
- Built with [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) and [Three.js](https://threejs.org/)