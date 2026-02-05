# c-payment

<div align="center">

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=flat-square&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.2.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**A modern cryptocurrency payment platform with user and admin dashboards**

[Features](#-features) • [Installation](#-installation) • [Deployment](#-deployment) • [Contributing](#-contributing)

</div>

---

## Overview

**c-payment** is a full-featured cryptocurrency payment platform built with **React 18**, **Vite 6**, and **Bootstrap 5**. This application provides an intuitive interface for handling cryptocurrency payments, managing wallets, viewing reports, and comprehensive admin dashboard capabilities.

---

## Features

### User Features

- 🏠 **Home & Landing Pages** - Multiple home page variants (Index, Index 2, Index 3)
- 🔐 **Authentication** - Sign In, Sign Up, Forgot Password, New Password flows
- 📄 **Invoice Management** - Create and manage payment invoices
- 🔌 **Plugin Integration** - E-commerce plugin integration pages
- 💰 **Supported Coins** - View supported cryptocurrency details
- 📊 **Platform Status** - Monitor platform, maintenance, conversion rates, and API service status
- ℹ️ **Informational Pages** - About Us, Contact Us, Terms & Conditions

### Admin Dashboard Features

- 📈 **Dashboard Overview** - Analytics and summaries
- 💳 **Payment Management** - Track and manage payments
- 💸 **Refund Handling** - Process refunds efficiently
- 🏦 **Withdrawal Management** - Handle withdrawal requests
- 📊 **Reports Generation** - Comprehensive financial and transaction reports
- 🔗 **Wallet Integration** - Connect and manage crypto wallets
- ⚙️ **Settings**:
  - Information settings
  - Password & 2FA security
  - Payment configuration
  - Security settings
  - Notification preferences
  - API & Plugin settings
- 💬 **Support System** - FAQ, feedback, and support ticket management

---

## Tech Stack

| Technology       | Version | Purpose                 |
| ---------------- | ------- | ----------------------- |
| React            | 18.3.1  | UI Framework            |
| Vite             | 6.0.5   | Build Tool & Dev Server |
| Bootstrap        | 5.2.3   | CSS Framework           |
| React Router DOM | 7.1.1   | Client-side Routing     |
| Formik           | 2.4.6   | Form Management         |
| Yup              | 1.6.1   | Form Validation         |
| React ApexCharts | 1.7.0   | Data Visualization      |
| React Toastify   | 11.0.2  | Notifications           |
| React Icons      | 5.4.0   | Icon Library            |
| Font Awesome     | 6.7.2   | Icons                   |

---

## Project Structure

```
c-payment/
├── public/                      # Static assets served directly
│   └── assets/
│       ├── fonts/              # Custom fonts (Gilroy family)
│       ├── iconsLibraries/     # Icon library assets
│       ├── images/             # Images and illustrations
│       ├── js/                 # JavaScript vendor files
│       └── vendor/             # CSS vendor files (Bootstrap, Font Awesome)
│
├── src/
│   ├── adminPanel/             # Admin dashboard components
│   │   ├── assets/            # Admin-specific images, icons
│   │   ├── components/        # Admin reusable components
│   │   │   ├── apexChart/    # Chart components (Bar, Donut, Pie)
│   │   │   ├── chatInterface/# Chat widget
│   │   │   ├── myWallet/     # Wallet components
│   │   │   ├── paymentDetail/ # Payment detail views
│   │   │   ├── sideBar/      # Admin sidebar navigation
│   │   │   ├── topBar/       # Admin top bar
│   │   │   └── ...
│   │   └── pages/            # Admin page components
│   │       ├── OverviewPage.jsx
│   │       ├── PaymentPage.jsx
│   │       ├── ReportsPage.jsx
│   │       └── ...
│   │
│   ├── assets/                # Global assets (images, icons)
│   ├── components/            # Shared components
│   │   ├── navbar/           # Main navigation
│   │   ├── footer/           # Site footer
│   │   └── backToTop/        # Scroll to top button
│   ├── hooks/                 # Custom React hooks
│   │   └── useBootstrapForAdminPages.js
│   ├── pages/                 # Public-facing pages
│   │   ├── IndexPage.jsx
│   │   ├── SignInPage.jsx
│   │   ├── InvoicePage.jsx
│   │   └── ...
│   ├── App.css               # App-specific styles
│   ├── App.jsx               # Main app with routing
│   ├── index.css             # Global styles
│   └── main.jsx              # React entry point
│
├── .gitignore                 # Git ignore rules
├── .gitattributes             # Git attributes
├── .env.example               # Environment variable template
├── vercel.json               # Vercel deployment config
├── eslint.config.js          # ESLint configuration
├── vite.config.js            # Vite configuration
├── package.json              # Dependencies & scripts
└── README.md                 # This file
```

---

## Installation

### Prerequisites

- **Node.js** v16 or higher
- **npm** v8 or higher (or yarn/pnpm)

### Local Development Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/syed-ahmad-global/c-payment.git
   cd c-payment
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create environment file** (optional)

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

### Environment Variables

Create a `.env` file in the root directory (see `.env.example`):

```env
# API Configuration
VITE_API_BASE_URL=https://your-api.com/api
VITE_API_TIMEOUT=30000

# App Configuration
VITE_APP_NAME=Crypto Payment Platform
VITE_APP_URL=https://your-domain.com

# Environment
VITE_ENV=development
```

---

## Deployment

### Deploy to Vercel (Recommended)

#### Option 1: Via Vercel CLI

1. **Install Vercel CLI**

   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**

   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

#### Option 2: Via GitHub Integration

1. **Push code to GitHub**

   ```bash
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/syed-ahmad-global/c-payment.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Vite configuration
   - Click **Deploy**

#### Option 3: Manual Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your repository
3. Configure build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Click **Deploy**

### Deploy to Other Platforms

#### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

#### AWS S3 + CloudFront

1. Build the project: `npm run build`
2. Upload `dist/` folder to S3
3. Configure CloudFront distribution
4. Set up SPA redirect rules

---

## Available Scripts

| Command           | Description                                         |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Start development server at `http://localhost:5173` |
| `npm run build`   | Build for production (outputs to `dist/`)           |
| `npm run preview` | Preview production build locally                    |
| `npm run lint`    | Run ESLint for code quality checks                  |

---

## Troubleshooting

### Build Issues

**Issue**: Build fails with rollup errors

```bash
# Solution: Clean install
rm -rf node_modules package-lock.json
npm install
```

**Issue**: Port 5173 already in use

```bash
# Solution: Use different port
npm run dev -- --port 3000
```

### Deployment Issues

**Issue**: Blank page after deployment

- Check `vercel.json` has correct rewrite rules for SPA
- Ensure all paths in `index.html` use relative paths (`./`)

**Issue**: Assets not loading

- Verify asset paths use relative imports
- Check `public/` folder structure

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Use meaningful variable/function names
- Add comments for complex logic
- Test your changes before submitting PR

---

## Roadmap / Future Improvements

- [ ] Add unit and integration tests (Jest/Vitest)
- [ ] Add E2E tests (Playwright/Cypress)
- [ ] Implement internationalization (i18n)
- [ ] Add more cryptocurrency support
- [ ] Enhance accessibility (WCAG AA compliance)
- [ ] Add PWA capabilities
- [ ] Implement dark mode toggle
- [ ] Add API rate limiting
- [ ] Integrate real-time notifications (WebSocket)

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Support & Contact

- 📧 Email: [ahmad53.work@gmail.com](mailto:ahmad53.work@gmail.com)
- 🐛 Issues: [GitHub Issues](https://github.com/syed-ahmad-global/c-payment/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/syed-ahmad-global/c-payment/discussions)

---

<div align="center">

**Built with ❤️ using React & Vite**

[⬆ Back to Top](#c-payment)

</div>
