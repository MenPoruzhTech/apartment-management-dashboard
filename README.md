# ApartmentHub - Smart Community Management Dashboard

A comprehensive apartment and community management solution built with Next.js 14, featuring separate admin and resident portals for efficient property management.

## 🏢 Features

### Admin Portal
- **Dashboard**: Overview of key metrics, occupancy rates, and revenue analytics
- **Resident Management**: Complete resident database with filtering and search
- **Analytics**: Detailed insights on payments, maintenance, occupancy, and visitor patterns
- **Billing & Payments**: Track payment status and generate reports
- **Maintenance**: Manage maintenance requests and track completion
- **Security & Visitors**: Monitor visitor access and security logs

### Resident Portal
- **Dashboard**: Personal overview with payment status and quick actions
- **Payments**: View bills, payment history, and manage payment methods
- **Complaints**: Submit and track maintenance requests
- **Visitors**: Register and manage visitor access
- **Notices**: View important announcements and updates

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with custom styling
- **Charts**: Recharts for data visualization
- **State Management**: React Query for server state
- **Authentication**: JWT-based auth system
- **Icons**: Lucide React
- **Fonts**: Geist font family

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd apartment-management-dashboard
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run the development server**
   ```bash
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn start` - Start production server
- `yarn lint` - Run ESLint

## 🏗️ Project Structure

```
apartment-management-dashboard/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin portal pages
│   ├── resident/          # Resident portal pages
│   ├── api/               # API routes
│   └── login/             # Authentication pages
├── components/            # Reusable UI components
│   ├── admin/             # Admin-specific components
│   ├── resident/          # Resident-specific components
│   └── ui/                # Base UI components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions and configurations
└── providers/             # React context providers
```

## 🎨 Design System

The project uses a custom design system built on top of Tailwind CSS with:
- Consistent color palette with dark/light theme support
- Typography scale using Geist fonts
- Spacing and layout utilities
- Custom component variants
- Responsive design patterns

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS v4 with PostCSS configuration:
- Custom color variables for theming
- Extended spacing and typography
- Custom animations and transitions

### PostCSS
Configured to work with Tailwind CSS v4:
```javascript
// postcss.config.mjs
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔐 Authentication

The app includes a JWT-based authentication system with:
- Login/logout functionality
- Role-based access control (Admin/Resident)
- Protected routes
- Session management

## 📊 Data Visualization

Built-in analytics and reporting features:
- Revenue charts and trends
- Occupancy analytics
- Payment tracking
- Maintenance metrics
- Visitor statistics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

---

Built with ❤️ for modern apartment communities
