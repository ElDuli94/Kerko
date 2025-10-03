# Kerko - The Balkans' Leading Marketplace

A modern, full-featured marketplace platform inspired by Finn.no, built specifically for the Balkans region. Kerko allows users to buy, sell, and find everything they need - from cars and real estate to jobs and services.

## 🌟 Features

### Core Functionality
- **Multi-category marketplace**: Cars, motorcycles, boats, real estate, jobs, and general marketplace
- **Advanced search and filtering**: Find exactly what you're looking for with powerful filters
- **User authentication**: Secure login and registration system
- **Favorites system**: Save listings you're interested in
- **Messaging system**: Contact sellers directly
- **Responsive design**: Works perfectly on desktop, tablet, and mobile

### Categories
- 🏪 **Marketplace**: Electronics, clothing, furniture, sports, hobby items, services
- 🚗 **Cars**: Complete car listings with detailed specifications
- 🏍️ **Motorcycles**: Motorcycle and scooter listings
- ⛵ **Boats**: Sailboats, motorboats, yachts, and fishing boats
- 🏠 **Real Estate**: Apartments, houses, commercial properties, vacation homes
- 💼 **Jobs**: IT, finance, healthcare, education, sales, construction

### User Features
- **Profile management**: Complete user profiles with ratings and verification
- **My listings**: Manage your own listings
- **Favorites**: Save and organize favorite listings
- **Messages**: Communicate with buyers and sellers
- **Search history**: Keep track of your searches
- **Saved searches**: Get notified about new listings matching your criteria

## 🚀 Technology Stack

- **Frontend**: React 18 with TypeScript
- **Framework**: Next.js 14 (App Router)
- **UI Library**: Material-UI (MUI) v5
- **State Management**: React Context API
- **Form Handling**: React Hook Form with Yup validation
- **Styling**: Material-UI theming system
- **Icons**: Material-UI Icons

## 📁 Project Structure

```
kerko/
├── components/           # Reusable UI components
│   ├── Navbar.tsx       # Main navigation bar
│   ├── Footer.tsx       # Site footer
│   └── ListingCard.tsx  # Listing display component
├── contexts/            # React Context providers
│   ├── UserContext.tsx  # User authentication and profile
│   └── SearchContext.tsx # Search and filtering state
├── mock-data/           # Sample data for development
│   ├── listings.json    # Sample listings
│   └── categories.json  # Category definitions
├── pages/               # Next.js pages
│   ├── index.tsx        # Homepage
│   ├── marketplace.tsx  # Marketplace category page
│   ├── cars.tsx         # Cars category page
│   ├── cars/[id].tsx    # Individual car listing
│   ├── login.tsx        # Login/register page
│   └── profile.tsx      # User profile page
├── public/              # Static assets
├── styles/              # Global styles
└── utils/               # Utility functions
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kerko
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design System

### Color Palette
- **Primary**: #1976d2 (Blue)
- **Secondary**: #dc004e (Red)
- **Background**: #f5f5f5 (Light Gray)
- **Text**: #212121 (Dark Gray)

### Typography
- **Font Family**: Roboto
- **Headings**: Bold weights (600-700)
- **Body**: Regular weight (400)

### Components
- **Cards**: Subtle shadows with hover effects
- **Buttons**: Rounded corners, no text transformation
- **Forms**: Consistent spacing and validation
- **Navigation**: Sticky header with responsive design

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: 1200px+ (Full layout with sidebar)
- **Tablet**: 768px - 1199px (Adapted layout)
- **Mobile**: < 768px (Stacked layout with mobile menu)

## 🔧 Customization

### Adding New Categories
1. Update `mock-data/categories.json`
2. Create new category page in `pages/`
3. Add category to navigation in `components/Navbar.tsx`

### Modifying Mock Data
- Edit `mock-data/listings.json` for sample listings
- Update `mock-data/categories.json` for category structure
- All data follows TypeScript interfaces defined in components

### Styling Changes
- Modify theme in `pages/_app.tsx`
- Update component styles in individual component files
- Global styles can be added to `styles/` directory

## 🌍 Internationalization

The platform is prepared for multiple languages:
- **English** (default)
- **Serbian** (Srpski)
- **Croatian** (Hrvatski)
- **Bosnian** (Bosanski)
- **Albanian** (Shqip)
- **Macedonian** (Македонски)

Language switching is implemented in the navbar component.

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
1. Build the project: `npm run build`
2. Deploy the `.next` folder to your hosting platform
3. Ensure Node.js 18+ is available

## 📊 Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Components loaded on demand
- **SEO Optimization**: Meta tags and structured data
- **Caching**: Browser caching for static assets

## 🔒 Security Features

- **Input Validation**: All forms validated with Yup schemas
- **XSS Protection**: React's built-in XSS protection
- **CSRF Protection**: Next.js CSRF protection
- **Secure Headers**: Security headers in `_document.tsx`

## 🧪 Testing

Currently using mock data for development. For production:
- Add unit tests with Jest/React Testing Library
- Add integration tests for user flows
- Add E2E tests with Cypress or Playwright

## 📈 Future Enhancements

- **Real API Integration**: Replace mock data with real backend
- **Payment Integration**: Stripe/PayPal integration
- **Real-time Chat**: WebSocket-based messaging
- **Push Notifications**: Browser notifications for new messages
- **Advanced Analytics**: User behavior tracking
- **Mobile App**: React Native mobile application
- **AI Recommendations**: Machine learning for personalized suggestions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by Finn.no's excellent marketplace design
- Built with modern React and Next.js best practices
- UI components from Material-UI
- Icons from Material-UI Icons

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Kerko** - Connecting the Balkans through commerce 🚀

