# Portfolio Landing Page

Professional portfolio landing page for Matias Trapaglia - Principal Validation Engineer at Marvell Technology.

## 🚀 Quick Start

### Start All Services

```bash
./start_all.sh
```

This will:
- Check and kill any processes on ports 3020 and 3021
- Start the frontend on port 3020 (bound to 127.0.0.1)
- Start the backend on port 3021 (if configured)
- Show initial log snippets (full logs in /tmp/frontend.log and /tmp/backend.log)

### Live site (with token)

- https://matiastrapaglia.space/?token=gaelito2025
- Project assets: https://matiastrapaglia.space/projects/<image>.jpg

### Stop All Services

```bash
./stop_all.sh
```

### Manual Start

```bash
npm run dev              # Development server on 3020
npm run build            # Production build
npm run start            # Production server on 3020 (runs .next/standalone/server.js)
```

## 📋 Features

### Sections
- **Hero** - Animated introduction with name, role, and CTAs
- **Projects Bento Grid** - Showcase of 3 featured projects
- **Experience Timeline** - Career progression at Marvell Technology
- **Skills & Tech Stack** - 6 categories of technical expertise
- **Footer** - Social links and navigation

### Design
- 🌑 Dark modern theme with glassmorphism effects
- 🎨 Cyan blue accent color (#06B6D4)
- ✨ Smooth Framer Motion animations
- 📱 Fully responsive (mobile-first)
- ⚡ Optimized performance

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Animations:** Framer Motion 12.26
- **Icons:** Lucide React
- **Utilities:** clsx, tailwind-merge

## 📁 Project Structure

```
landing_page/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main landing page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Hero.tsx          # Hero section
│   ├── BentoGrid.tsx     # Projects grid
│   ├── ProjectCard.tsx   # Project cards
│   ├── Experience.tsx    # Timeline
│   ├── Skills.tsx        # Skills grid
│   └── Footer.tsx        # Footer
├── lib/
│   ├── data/             # Content data
│   │   ├── projects.ts   # Projects info
│   │   ├── experience.ts # Work history
│   │   └── skills.ts     # Skills data
│   ├── constants.ts      # Site config
│   └── utils.ts          # Utilities
├── public/
│   ├── projects/         # Project images
│   └── cv/              # CV file
├── start_all.sh         # Launch script
└── stop_all.sh          # Stop script
```

## 🎨 Customization

### Update Projects

Edit `lib/data/projects.ts`:

```typescript
export const projects: Project[] = [
  {
    id: 1,
    title: "Your Project",
    description: "Description",
    liveUrl: "https://...",
    githubUrl: "https://github.com/...",
    tech: ["Tech1", "Tech2"],
    featured: true,
  },
];
```

### Update Experience

Edit `lib/data/experience.ts` to add/modify work positions.

### Update Skills

Edit `lib/data/skills.ts` to modify skill categories.

### Update Social Links

Edit `lib/constants.ts`:

```typescript
export const SOCIAL_LINKS = {
  github: "https://github.com/MDTrapaglia",
  linkedin: "https://www.linkedin.com/in/matiastrapaglia",
};
```

### Add CV

Replace `public/cv/Matias Trapaglia - CV.pdf` with your actual CV file (keep the name/route so existing links keep working).

### Add Project Images

Add images to `public/projects/`:
- `iot.jpg`
- `status.jpg`
- `onchain_game.jpg`

## 🌐 Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3021
NEXT_PUBLIC_SITE_URL=http://localhost:3020
```

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or use the start_all script
./start_all.sh
```

## 🏗️ Build & Deploy

```bash
# Build for production
npm run build

# Test production build locally
npm run start

# Deploy (Vercel, Netlify, etc.)
# Follow platform-specific instructions
```

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `./start_all.sh` | Start frontend + backend |
| `./stop_all.sh` | Stop all services |

## 🎯 Features to Add

- [ ] Add actual project screenshots
- [ ] Replace CV placeholder with real PDF
- [ ] Add LinkedIn URL
- [ ] Implement contact form
- [ ] Add Google Analytics
- [ ] Add blog section
- [ ] Optimize images (WebP format)
- [ ] Add testimonials section
- [ ] Run Lighthouse audit
- [ ] Add dark/light mode toggle

## 📄 License

ISC

## 👤 Author

**Matias Trapaglia**
- GitHub: [@MDTrapaglia](https://github.com/MDTrapaglia)
- Role: Principal Validation Engineer @ Marvell Technology

---

Built with ❤️ using Next.js 16 & Tailwind CSS
