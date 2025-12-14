# Kamplast Modern Web Application

A modern, responsive web application for Kamplast built with React, TypeScript, and Vite. This application serves as a digital storefront and management system, showcasing products and allowing administrative control.

## 🚀 Features

### Public Interface
- **Modern Design**: Responsive layout with a clean, professional aesthetic.
- **Home Page**: Engaging landing page with hero section and feature highlights.
- **Product Catalog**: Dynamic product pages (`/produse/:slug`) displaying offerings.
- **Gallery**: Visual showcase of projects/products.
- **About & Contact**: Informational pages with company details and contact forms.

### Admin Dashboard (Protected)
- **Authentication**: Secure login system.
- **Dashboard**: Overview of system status.
- **Category Management**: Create, update, and organize product categories.
- **Product Management**: Full CRUD operations for products.
- **Partner Management**: Manage business partners and logos.

## 🛠️ Tech Stack

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), `clsx`, `tailwind-merge`
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Linting**: ESLint

## 📂 Project Structure

```
src/
├── components/     # Reusable UI components (Layout, ProtectedRoute, etc.)
├── context/        # React Context (AuthContext, DataContext)
├── pages/          # Page components
│   ├── admin/      # Admin dashboard pages (Login, Dashboard, Managers)
│   └── ...         # Public pages (Home, About, Contact, etc.)
├── App.tsx         # Main application component with Routing
└── main.tsx        # Entry point
```

## 🏁 Getting Started

### Prerequisites
- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd modern-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

Build the project for deployment:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
