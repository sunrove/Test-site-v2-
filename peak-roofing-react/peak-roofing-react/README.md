# Peak Roofing Co. — React + Vite Frontend

A pure React + Vite frontend application for Peak Roofing Co., optimized for Vercel deployment.

## 🚀 Features

- **Pure React Frontend** — No backend, no Express server
- **Vite Build Tool** — Lightning-fast development and production builds
- **React Router** — Client-side routing for all pages
- **Responsive Design** — Mobile-first, works on all devices
- **Dark Theme** — Navy background with orange accents
- **AI Chatbot** — Captures visitor leads (name, phone, service)
- **Contact Form** — Lead capture with validation
- **Zero Backend** — Ready for Vercel deployment

## 📁 Project Structure

```
peak-roofing-react/
├── index.html              # Entry HTML
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies
├── src/
│   ├── main.jsx           # React entry point
│   ├── App.jsx            # Router & layout
│   ├── index.css          # Global styles
│   ├── components/
│   │   ├── Navbar.jsx     # Navigation
│   │   ├── Footer.jsx     # Footer
│   │   └── Chatbot.jsx    # AI chatbot widget
│   └── pages/
│       ├── Home.jsx       # Homepage
│       ├── Services.jsx   # Services page
│       ├── About.jsx      # About page
│       └── Contact.jsx    # Contact page
└── README.md              # This file
```

## 🛠 Development

### Prerequisites
- Node.js 16+ (npm or pnpm)

### Install Dependencies
```bash
npm install
# or
pnpm install
```

### Run Development Server
```bash
npm run dev
# or
pnpm dev
```

The app will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
# or
pnpm build
```

This creates an optimized `dist/` folder ready for deployment.

### Preview Production Build
```bash
npm run preview
# or
pnpm preview
```

## 🚀 Deploy to Vercel

### Option 1: Vercel CLI (Easiest)
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite and deploy

### Option 3: Drag & Drop
1. Run `npm run build`
2. Go to [vercel.com](https://vercel.com)
3. Drag the `dist/` folder onto Vercel
4. Your site is live!

## 📄 Pages

- **Home** (`/`) — Hero, services, testimonials, CTA
- **Services** (`/services`) — Detailed service offerings
- **About** (`/about`) — Company story, values, certifications
- **Contact** (`/contact`) — Contact form and information

## 💬 Chatbot

The floating chatbot captures visitor information:
1. Asks for name
2. Asks for phone number
3. Asks for service needed
4. Saves lead data to browser's localStorage

**To integrate with a backend:**
- Replace localStorage with API call to your backend
- Send lead data to your CRM or email service

## 📋 Contact Form

The contact form collects:
- Name (required)
- Phone (required)
- Email (optional)
- Service needed (required)
- Message (optional)

**To send emails:**
- Use Vercel's built-in form handling
- Integrate with EmailJS, Formspree, or your backend API
- Connect to your CRM (HubSpot, Pipedrive, etc.)

## 🎨 Customization

### Update Business Info
Search and replace:
- `(214) 555-0199` → Your phone
- `info@peakroofingco.com` → Your email
- `Dallas, Texas` → Your location
- `TX-2024-8841` → Your license

### Change Colors
Edit `src/index.css`:
- `#f97316` → Your primary color (orange)
- `#0f1419` → Your background (dark navy)
- `#e8e8e8` → Your text color

### Add Images
Replace emoji with real images:
- Create `/public/images/` folder
- Add images there
- Update HTML `<img>` tags with paths

## 📱 Mobile Optimization

- Fully responsive design
- Touch-friendly buttons
- Optimized for all screen sizes
- Fast loading (Vite optimized)

## ♿ Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- High contrast colors (WCAG AA)

## 🔒 Security

- No backend exposure
- No sensitive data in client code
- HTTPS by default on Vercel
- No external API calls

## 📊 Analytics

Add Google Analytics to `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🐛 Troubleshooting

**Build fails?**
- Clear `node_modules` and `dist/`
- Run `npm install` again
- Check Node version (16+)

**Styles not loading?**
- Ensure `src/index.css` is imported in `src/main.jsx`
- Clear browser cache

**Chatbot not working?**
- Check browser console (F12)
- Ensure JavaScript is enabled
- Clear localStorage if needed

## 📞 Support

- Vite docs: https://vitejs.dev
- React docs: https://react.dev
- Vercel docs: https://vercel.com/docs

## 📝 License

This website is for Peak Roofing Co. All rights reserved.

---

**Ready to deploy?** Run `npm run build` and upload to Vercel! 🚀
