import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, MessageCircle, MapPin, Clock, Phone, Mail, ChevronDown } from 'lucide-react';

const LinhsCoffee = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'location', label: 'Location' },
    { id: 'contact', label: 'Contact' }
  ];

  const coffeeMenu = [
    { name: 'Espresso', desc: 'Rich and bold single shot', price: '$3.50' },
    { name: 'Cappuccino', desc: 'Espresso with steamed milk foam', price: '$4.50' },
    { name: 'Latte', desc: 'Smooth espresso with silky milk', price: '$4.75' },
    { name: 'Americano', desc: 'Espresso with hot water', price: '$3.75' }
  ];

  const signatureDrinks = [
    { name: 'Mountain Mist Latte', desc: 'Lavender-infused latte with honey', price: '$5.50' },
    { name: 'Sunset Cold Brew', desc: 'Orange & vanilla cold brew', price: '$5.75' },
    { name: 'Matcha Sunrise', desc: 'Premium matcha with oat milk', price: '$5.25' },
    { name: 'Caramel Cloud', desc: 'Salted caramel macchiato', price: '$5.50' }
  ];

  const pastries = [
    { name: 'Butter Croissant', desc: 'Flaky, buttery French pastry', price: '$3.50' },
    { name: 'Almond Danish', desc: 'Sweet almond cream filling', price: '$4.25' },
    { name: 'Blueberry Muffin', desc: 'Fresh blueberries, vanilla glaze', price: '$3.75' },
    { name: 'Chocolate Éclair', desc: 'Classic French choux pastry', price: '$4.50' }
  ];

  const lightMeals = [
    { name: 'Avocado Toast', desc: 'Sourdough, poached egg, microgreens', price: '$8.50' },
    { name: 'Caprese Sandwich', desc: 'Fresh mozzarella, tomato, basil', price: '$9.00' },
    { name: 'Breakfast Bowl', desc: 'Granola, yogurt, seasonal fruit', price: '$7.50' },
    { name: 'Quiche Lorraine', desc: 'Classic French egg tart', price: '$8.00' }
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <h1 className={`text-2xl font-serif transition-colors ${scrolled ? 'text-amber-900' : 'text-white'}`}>
                Linh's Coffee Co.
              </h1>
              <p className={`text-xs transition-colors ${scrolled ? 'text-stone-600' : 'text-stone-200'}`}>
                Best Cafe with a View
              </p>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors ${scrolled ? 'text-stone-700 hover:text-amber-800' : 'text-white hover:text-stone-200'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className={scrolled ? 'text-stone-700' : 'text-white'} />
              ) : (
                <Menu className={scrolled ? 'text-stone-700' : 'text-white'} />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-3 text-stone-700 hover:bg-stone-100"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-stone-800 to-emerald-900">
          <div className="absolute inset-0 bg-black opacity-40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-serif mb-4 animate-fade-in">
            Best Cafe with a View
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-stone-200">
            Enjoy handcrafted coffee, fresh pastries, and breathtaking scenery
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('menu')}
              className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-3 rounded-full transition-all transform hover:scale-105"
            >
              View Menu
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="bg-transparent border-2 border-white hover:bg-white hover:text-stone-900 text-white px-8 py-3 rounded-full transition-all"
            >
              Visit Us
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-white" size={32} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 text-center mb-12">
            Our Story
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-stone-700 mb-6 leading-relaxed">
                Nestled in a location where nature meets urban elegance, Linh's Coffee Co. was born from a passion for exceptional coffee and the belief that every cup should be enjoyed with a view that takes your breath away.
              </p>
              <p className="text-lg text-stone-700 mb-6 leading-relaxed">
                We carefully source our beans from sustainable farms, ensuring every sip tells a story of quality and care. Our cozy, minimalist space invites you to slow down, savor the moment, and connect with what matters most.
              </p>
              <p className="text-lg text-stone-700 leading-relaxed">
                Whether you're starting your day, taking a break, or watching the sunset, we provide the perfect backdrop for life's meaningful moments.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-48 bg-gradient-to-br from-amber-200 to-amber-400 rounded-lg"></div>
              <div className="h-48 bg-gradient-to-br from-emerald-200 to-emerald-400 rounded-lg mt-8"></div>
              <div className="h-48 bg-gradient-to-br from-stone-300 to-stone-500 rounded-lg -mt-8"></div>
              <div className="h-48 bg-gradient-to-br from-amber-300 to-stone-400 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 text-center mb-12">
            Our Menu
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-serif text-amber-800 mb-6 flex items-center">
                <span className="mr-2">☕</span> Coffee
              </h3>
              {coffeeMenu.map((item, idx) => (
                <div key={idx} className="mb-6 pb-6 border-b border-stone-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-medium text-stone-800">{item.name}</h4>
                    <span className="text-amber-700 font-medium">{item.price}</span>
                  </div>
                  <p className="text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-2xl font-serif text-amber-800 mb-6 flex items-center">
                <span className="mr-2">🧋</span> Signature Drinks
              </h3>
              {signatureDrinks.map((item, idx) => (
                <div key={idx} className="mb-6 pb-6 border-b border-stone-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-medium text-stone-800">{item.name}</h4>
                    <span className="text-amber-700 font-medium">{item.price}</span>
                  </div>
                  <p className="text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-2xl font-serif text-amber-800 mb-6 flex items-center">
                <span className="mr-2">🥐</span> Pastries & Desserts
              </h3>
              {pastries.map((item, idx) => (
                <div key={idx} className="mb-6 pb-6 border-b border-stone-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-medium text-stone-800">{item.name}</h4>
                    <span className="text-amber-700 font-medium">{item.price}</span>
                  </div>
                  <p className="text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-2xl font-serif text-amber-800 mb-6 flex items-center">
                <span className="mr-2">🍽️</span> Light Meals
              </h3>
              {lightMeals.map((item, idx) => (
                <div key={idx} className="mb-6 pb-6 border-b border-stone-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-medium text-stone-800">{item.name}</h4>
                    <span className="text-amber-700 font-medium">{item.price}</span>
                  </div>
                  <p className="text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 text-center mb-12">
            Gallery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(12)].map((_, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br ${
                  idx % 4 === 0 ? 'from-amber-200 to-amber-400' :
                  idx % 4 === 1 ? 'from-emerald-200 to-emerald-400' :
                  idx % 4 === 2 ? 'from-stone-300 to-stone-500' :
                  'from-amber-300 to-stone-400'
                } rounded-lg hover:scale-105 transition-transform cursor-pointer ${
                  idx % 3 === 0 ? 'h-64' : 'h-48'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 text-center mb-12">
            Visit Us
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-serif text-amber-800 mb-4 flex items-center">
                  <MapPin className="mr-2" /> Location
                </h3>
                <p className="text-stone-700 text-lg">
                  123 Scenic View Drive<br />
                  Mountain Valley, MV 12345
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-serif text-amber-800 mb-4 flex items-center">
                  <Clock className="mr-2" /> Hours
                </h3>
                <div className="text-stone-700">
                  <p className="mb-2"><span className="font-medium">Monday - Friday:</span> 7:00 AM - 8:00 PM</p>
                  <p className="mb-2"><span className="font-medium">Saturday - Sunday:</span> 8:00 AM - 9:00 PM</p>
                  <p className="mt-4 text-emerald-700 italic">
                    ✨ Best time for sunset views: 5:00 PM - 7:00 PM
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-amber-800 mb-4 flex items-center">
                  <Phone className="mr-2" /> Contact
                </h3>
                <p className="text-stone-700 text-lg">
                  (555) 123-4567
                </p>
              </div>
            </div>

            <div className="h-96 bg-gradient-to-br from-emerald-300 to-amber-300 rounded-lg flex items-center justify-center">
              <p className="text-white text-lg font-medium">Map View</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 text-center mb-12">
            Get In Touch
          </h2>

          <div className="space-y-6 mb-12">
            <div>
              <label className="block text-stone-700 mb-2 font-medium">Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-stone-700 mb-2 font-medium">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-stone-700 mb-2 font-medium">Message</label>
              <textarea
                rows="5"
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Tell us what's on your mind..."
              ></textarea>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                alert('Thank you for your message! We\'ll get back to you soon.');
              }}
              className="w-full bg-amber-700 hover:bg-amber-800 text-white px-8 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              Send Message
            </button>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="#" className="text-stone-600 hover:text-amber-700 transition-colors">
              <Instagram size={32} />
            </a>
            <a href="#" className="text-stone-600 hover:text-amber-700 transition-colors">
              <Facebook size={32} />
            </a>
            <a href="#" className="text-stone-600 hover:text-amber-700 transition-colors">
              <MessageCircle size={32} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-serif mb-2">Linh's Coffee Co.</h3>
          <p className="text-stone-200 mb-4">Best Cafe with a View</p>
          <p className="text-stone-300 text-sm">
            © 2026 Linh's Coffee Co. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LinhsCoffee;