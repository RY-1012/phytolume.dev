# 🌿 Phytolume.dev - Living AI Portfolio

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React Three Fiber](https://img.shields.io/badge/React%20Three%20Fiber-8.x-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![License](https://img.shields.io/badge/license-MIT-green)

An immersive 3D ecosystem portfolio where professional identity becomes an interactive biome. Built with Next.js 14 and React Three Fiber, this living portfolio transforms static resume data into a visually stunning, self-evolving ecosystem.

## ✨ Features

### 🌳 **Skill Canopy**
- Dynamic branching tree structure with glowing skill leaves
- Real-time pulsing based on GitHub activity
- Skills: Python, TensorFlow, Django, PyTorch, Computer Vision, and more

### 🦈 **Project Organisms**
Each project is a unique digital organism with procedurally generated behaviors:
- **YOLOv4 Food Detection** → Fast-moving "predator" with motion trails
- **ML Business Dashboard** → Pulsating data "coral" with multiple branches
- **Django LMS** → Communal "hive" with hexagonal structure

### 🌱 **Experience Root System**
- Timeline visualization extending as roots beneath the ecosystem
- Certifications and experiences nourish the system
- Includes: Google AI Essentials, Forage Virtual Experience, and more

### 📊 **Real-time GitHub Integration**
- Automated API calls fetch commit history and repository data
- Growth animations triggered by new commits
- Ecosystem health pulses in rhythm with contribution activity
- Currently tracking **63 annual contributions**

### 📈 **Visitor Analytics**
- Supabase-powered interaction tracking
- Visitor paths form natural trails through the ecosystem
- Real-time engagement metrics

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- GitHub Personal Access Token
- Supabase account (for analytics)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/phytolume.dev.git
cd phytolume.dev
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
GITHUB_TOKEN=your_github_personal_access_token
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_key
```

4. **Update GitHub username**
   
   Edit the following files and replace `YOUR_GITHUB_USERNAME` with your actual GitHub username:
   - `app/api/github/activity/route.ts`
   - `app/api/github/projects/route.ts`

5. **Set up Supabase**

Create a table in your Supabase project:
```sql
CREATE TABLE visitor_interactions (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT NOT NULL,
  interaction_type TEXT NOT NULL,
  metadata JSONB,
  timestamp TIMESTAMPTZ NOT NULL,
  user_agent TEXT,
  ip_address TEXT
);
```

6. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see your living ecosystem!

## 🎮 Interaction Guide

- **Rotate**: Click and drag to orbit around the ecosystem
- **Zoom**: Scroll to zoom in/out
- **Pan**: Right-click and drag to pan
- **Hover**: Hover over organisms to see details
- **Auto-rotate**: The scene automatically rotates when idle

## 🏗️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **3D Rendering**: React Three Fiber + Three.js
- **3D Utilities**: @react-three/drei
- **Animation**: Framer Motion 3D
- **Styling**: Tailwind CSS
- **Analytics**: Supabase
- **API Integration**: Octokit (GitHub REST API)
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
phytolume.dev/
├── app/
│   ├── api/
│   │   ├── github/
│   │   │   ├── activity/route.ts    # GitHub user activity
│   │   │   └── projects/route.ts    # Repository data
│   │   └── analytics/
│   │       └── track/route.ts       # Visitor tracking
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ecosystem/
│   │   ├── EcosystemScene.tsx       # Main 3D scene
│   │   ├── SkillCanopy.tsx          # Skill tree system
│   │   ├── ProjectOrganisms.tsx     # Project visualizations
│   │   ├── ExperienceRoots.tsx      # Experience timeline
│   │   └── CommitPulse.tsx          # GitHub activity pulse
│   └── ui/
│       └── LoadingScreen.tsx
├── lib/
│   └── utils.ts                     # Utility functions
├── types/
│   └── index.ts                     # TypeScript definitions
└── public/
```

## 🎨 Customization

### Adding New Skills
Edit `components/ecosystem/SkillCanopy.tsx`:
```typescript
const skills = [
  { name: 'Your Skill', color: '#hexcolor', intensity: 0.9 },
  // ...
];
```

### Adding New Projects
Edit `components/ecosystem/ProjectOrganisms.tsx`:
```typescript
const projects = [
  {
    name: 'Your Project',
    type: 'predator' | 'coral' | 'hive',
    color: '#hexcolor',
    position: [x, y, z],
    description: 'Description',
  },
];
```

### Customizing Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  'bio-green': '#00ff88',
  'bio-blue': '#00d4ff',
  'bio-purple': '#b800ff',
  // Add your custom colors
}
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The project can be deployed to any platform supporting Next.js 14:
- Netlify
- AWS Amplify
- Railway
- Render

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **3D Optimizations**:
  - Dynamic imports for client-only rendering
  - Efficient geometry instancing
  - LOD (Level of Detail) system
  - Frustum culling

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - Amazing 3D library
- [Three.js](https://threejs.org/) - WebGL 3D library
- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend as a service
- [GitHub API](https://docs.github.com/en/rest) - Repository data

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/phytolume.dev](https://github.com/yourusername/phytolume.dev)

---

**Made with 💚 and Three.js**
