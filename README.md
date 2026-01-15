# OTG Perfume E-commerce Website

A modern, responsive e-commerce website for luxury perfumes built with React and Tailwind CSS.

## 🌟 Features

### Design & UI
- **Modern Interface**: Clean, contemporary design with emerald green theme
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects, transitions, and scroll animations
- **Interactive Elements**: Dynamic product displays and comparison tables

### Key Sections
1. **Hero Section**
   - Eye-catching headline with brand statistics
   - Call-to-action button
   - Decorative grass border design
   - Animated product showcase

2. **Featured Products**
   - Large product display with ratings
   - Multiple product variants
   - Add to cart functionality
   - Customer review integration

3. **Collections**
   - Browse different perfume collections
   - Product count for each category
   - Hover effects on collection items
   - Visual collection showcase

4. **Statistics Dashboard**
   - Customer satisfaction metrics
   - Quality ratings
   - Repeat customer percentage
   - Recommendation rates

5. **Comparison Table**
   - Feature comparison with competitors
   - Visual checkmarks for available features
   - Responsive table design

6. **Footer**
   - Newsletter subscription
   - Quick links navigation
   - Company information
   - Social media integration ready

## 🛠️ Technologies Used

- **React**: Frontend framework for building the UI
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for modern icons
- **JavaScript (ES6+)**: Core programming language

## 📦 Components

### Main Components
- `PerfumeWebsite`: Main container component
- Header with navigation and sticky scroll effect
- Product cards with ratings
- Collection browser
- Statistics section
- Comparison table
- Footer with newsletter

## 🎨 Design Elements

### Color Scheme
- **Primary**: Emerald Green (#059669)
- **Secondary**: White (#FFFFFF)
- **Accent**: Purple/Pink gradients
- **Text**: Gray scale (#111827 - #6B7280)

### Typography
- **Headings**: Bold, large sizes (text-4xl to text-6xl)
- **Body**: Regular weight, readable sizes
- **CTAs**: Semibold, clear hierarchy

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd perfume-website
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Features Implementation

### Sticky Header
```javascript
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 50);
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### Product Data Structure
```javascript
const products = [
  { 
    id: 1, 
    name: 'Rose Garden', 
    price: 89, 
    image: '🌸', 
    rating: 4.8 
  },
  // More products...
];
```

## 🎨 Customization

### Changing Colors
Update the color scheme in the component:
```javascript
// Primary color classes
className="bg-emerald-600"  // Change to your color
className="text-emerald-700" // Update text colors
```

### Adding Products
Add new products to the products array:
```javascript
const products = [
  // Add your products here
  { id: 5, name: 'New Scent', price: 79, image: '🌺', rating: 4.7 }
];
```

### Modifying Sections
Each section is clearly commented and can be modified independently.

## 📊 Performance Optimization

- Lazy loading for images (ready to implement)
- Efficient state management
- Minimal re-renders
- Optimized Tailwind CSS bundle

## 🔧 Future Enhancements

- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Product filtering and search
- [ ] Product detail pages
- [ ] Checkout process
- [ ] Payment integration
- [ ] User reviews and ratings
- [ ] Wishlist feature
- [ ] Email notifications
- [ ] Admin dashboard

## 📄 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Design inspiration from modern e-commerce platforms
- Lucide React for beautiful icons
- Tailwind CSS for rapid styling
- React community for best practices

## 📞 Contact

For questions or support, please contact:
- Email: support@otgperfumes.com
- Website: www.otgperfumes.com

---

**Note**: This is a demonstration project. Replace placeholder content with actual product data and implement backend functionality for a production environment.
