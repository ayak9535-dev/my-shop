import React, { useState, useEffect } from 'react';
import './styles/App.css';
import { getTranslation, getCurrentLanguage, setLanguage } from './translations';

const App = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [showCart, setShowCart] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    phone: '',
    address: ''
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [language, setLanguageState] = useState(getCurrentLanguage());
  const [showBackToTop, setShowBackToTop] = useState(false);

  const products = [
    // هواتف ذكية
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      price: 25000,
      originalPrice: 28000,
      description: "أحدث هاتف من آبل مع شاشة 6.7 بوصة وكاميرا احترافية",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      rating: 4.8,
      reviews: 234,
      inStock: true,
      discount: 11,
      category: "هواتف"
    },
    {
      id: 4,
      name: "Samsung Galaxy S24",
      price: 22000,
      originalPrice: 24000,
      description: "هاتف ذكي متطور مع كاميرا 200 ميجابيكسل", 
      image: "https://images.unsplash.com/photo-1610792516286-524726503fb2?w=400",
      rating: 4.6,
      reviews: 178,
      inStock: false,
      discount: 8,
      category: "هواتف"
    },
    {
      id: 9,
      name: "iPhone 14",
      price: 18000,
      originalPrice: 20000,
      description: "هاتف آبل بمعالج A15 Bionic وكاميرا مزدوجة",
      image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400",
      rating: 4.5,
      reviews: 312,
      inStock: true,
      discount: 10,
      category: "هواتف"
    },
    {
      id: 10,
      name: "Google Pixel 8",
      price: 15000,
      originalPrice: 17000,
      description: "هاتف جوجل مع كاميرا AI متطورة ومعالج Tensor G3",
      image: "https://images.unsplash.com/photo-1511707171631-5e697d572aaf?w=400",
      rating: 4.4,
      reviews: 189,
      inStock: true,
      discount: 12,
      category: "هواتف"
    },
    {
      id: 11,
      name: "OnePlus 11",
      price: 12000,
      originalPrice: 14000,
      description: "هاتف أون بلس بمعالج Snapdragon 8 Gen 2",
      image: "https://images.unsplash.com/photo-1511707171631-5e697d572aaf?w=400",
      rating: 4.3,
      reviews: 156,
      inStock: true,
      discount: 14,
      category: "هواتف"
    },
    {
      id: 12,
      name: "Xiaomi 13 Pro",
      price: 10000,
      originalPrice: 12000,
      description: "هاتف شاومي بمعالج Snapdragon 8 Gen 2 وكاميرا Leica",
      image: "https://images.unsplash.com/photo-1511707171631-5e697d572aaf?w=400",
      rating: 4.2,
      reviews: 203,
      inStock: true,
      discount: 17,
      category: "هواتف"
    },

    // لابتوب
    {
      id: 2,
      name: "MacBook Pro M3", 
      price: 45000,
      originalPrice: 50000,
      description: "لابتوب احترافي بمعالج M3 وشاشة Retina عالية الدقة",
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
      rating: 4.9,
      reviews: 156,
      inStock: true,
      discount: 10,
      category: "لابتوب"
    },
    {
      id: 8,
      name: "Dell XPS 13",
      price: 35000,
      originalPrice: 38000,
      description: "لابتوب فائق الأداء مع شاشة 4K",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
      rating: 4.5,
      reviews: 145,
      inStock: true,
      discount: 8,
      category: "لابتوب"
    },
    {
      id: 13,
      name: "MacBook Air M2",
      price: 32000,
      originalPrice: 35000,
      description: "لابتوب آبل خفيف وقوي بمعالج M2",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
      rating: 4.7,
      reviews: 278,
      inStock: true,
      discount: 9,
      category: "لابتوب"
    },
    {
      id: 14,
      name: "HP Spectre x360",
      price: 28000,
      originalPrice: 32000,
      description: "لابتوب قابل للتحويل مع شاشة لمس 4K",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
      rating: 4.4,
      reviews: 167,
      inStock: true,
      discount: 13,
      category: "لابتوب"
    },
    {
      id: 15,
      name: "Lenovo ThinkPad X1",
      price: 25000,
      originalPrice: 28000,
      description: "لابتوب أعمال احترافي مع لوحة مفاتيح مضيئة",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
      rating: 4.6,
      reviews: 134,
      inStock: true,
      discount: 11,
      category: "لابتوب"
    },
    {
      id: 16,
      name: "ASUS ROG Strix",
      price: 22000,
      originalPrice: 25000,
      description: "لابتوب ألعاب بمعالج Intel i7 وكرت RTX 4060",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
      rating: 4.3,
      reviews: 189,
      inStock: true,
      discount: 12,
      category: "لابتوب"
    },

    // سماعات
    {
      id: 3,
      name: "AirPods Pro 2",
      price: 5500,
      originalPrice: 6000, 
      description: "سماعات لاسلكية مع إلغاء الضوضاء النشط",
      image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400",
      rating: 4.7,
      reviews: 89,
      inStock: true,
      discount: 8,
      category: "سماعات"
    },
    {
      id: 5,
      name: "Sony WH-1000XM5",
      price: 8000,
      originalPrice: 9000,
      description: "سماعات رأس لاسلكية مع أفضل إلغاء للضوضاء",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
      rating: 4.8,
      reviews: 267,
      inStock: true,
      discount: 11,
      category: "سماعات"
    },
    {
      id: 17,
      name: "Bose QuietComfort 45",
      price: 7000,
      originalPrice: 8000,
      description: "سماعات بوز مع إلغاء ضوضاء متقدم",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
      rating: 4.6,
      reviews: 198,
      inStock: true,
      discount: 13,
      category: "سماعات"
    },
    {
      id: 18,
      name: "Sennheiser HD 660S",
      price: 6000,
      originalPrice: 7000,
      description: "سماعات سينهايزر احترافية للاستماع",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
      rating: 4.5,
      reviews: 145,
      inStock: true,
      discount: 14,
      category: "سماعات"
    },
    {
      id: 19,
      name: "JBL Charge 5",
      price: 2500,
      originalPrice: 3000,
      description: "سماعة محمولة مقاومة للماء مع صوت قوي",
      image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400",
      rating: 4.4,
      reviews: 223,
      inStock: true,
      discount: 17,
      category: "سماعات"
    },
    {
      id: 20,
      name: "Beats Studio3",
      price: 4000,
      originalPrice: 5000,
      description: "سماعات Beats مع إلغاء ضوضاء وBluetooth",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
      rating: 4.2,
      reviews: 167,
      inStock: true,
      discount: 20,
      category: "سماعات"
    },

    // تابلت
    {
      id: 6,
      name: "iPad Air M2",
      price: 18000,
      originalPrice: 20000,
      description: "تابلت متطور للعمل والإبداع مع معالج M2",
      image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400",
      rating: 4.7,
      reviews: 123,
      inStock: true,
      discount: 10,
      category: "تابلت"
    },
    {
      id: 21,
      name: "iPad Pro 12.9",
      price: 25000,
      originalPrice: 28000,
      description: "تابلت آبل احترافي مع شاشة Liquid Retina XDR",
      image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400",
      rating: 4.8,
      reviews: 189,
      inStock: true,
      discount: 11,
      category: "تابلت"
    },
    {
      id: 22,
      name: "Samsung Galaxy Tab S9",
      price: 15000,
      originalPrice: 17000,
      description: "تابلت سامسونج مع شاشة AMOLED وS Pen",
      image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400",
      rating: 4.5,
      reviews: 156,
      inStock: true,
      discount: 12,
      category: "تابلت"
    },
    {
      id: 23,
      name: "Microsoft Surface Pro 9",
      price: 20000,
      originalPrice: 23000,
      description: "تابلت مايكروسوفت مع لوحة مفاتيح قابلة للفصل",
      image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400",
      rating: 4.4,
      reviews: 134,
      inStock: true,
      discount: 13,
      category: "تابلت"
    },
    {
      id: 24,
      name: "iPad mini 6",
      price: 12000,
      originalPrice: 14000,
      description: "تابلت آبل صغير الحجم مع معالج A15 Bionic",
      image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400",
      rating: 4.6,
      reviews: 201,
      inStock: true,
      discount: 14,
      category: "تابلت"
    },

    // ساعات ذكية
    {
      id: 7,
      name: "Apple Watch Series 9",
      price: 12000,
      originalPrice: 13500,
      description: "ساعة ذكية متطورة مع مراقبة الصحة واللياقة",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
      rating: 4.6,
      reviews: 198,
      inStock: true,
      discount: 11,
      category: "ساعات"
    },
    {
      id: 25,
      name: "Samsung Galaxy Watch 6",
      price: 8000,
      originalPrice: 9500,
      description: "ساعة سامسونج مع مراقبة النوم وضغط الدم",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
      rating: 4.4,
      reviews: 167,
      inStock: true,
      discount: 16,
      category: "ساعات"
    },
    {
      id: 26,
      name: "Garmin Venu 3",
      price: 6000,
      originalPrice: 7000,
      description: "ساعة Garmin للرياضيين مع GPS متقدم",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
      rating: 4.5,
      reviews: 145,
      inStock: true,
      discount: 14,
      category: "ساعات"
    },
    {
      id: 27,
      name: "Fitbit Versa 4",
      price: 4000,
      originalPrice: 5000,
      description: "ساعة Fitbit مع مراقبة اللياقة والصحة",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
      rating: 4.3,
      reviews: 189,
      inStock: true,
      discount: 20,
      category: "ساعات"
    },

    // كاميرات
    {
      id: 28,
      name: "Canon EOS R6 Mark II",
      price: 35000,
      originalPrice: 40000,
      description: "كاميرا احترافية مع استقرار الصورة المتقدم",
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
      rating: 4.7,
      reviews: 89,
      inStock: true,
      discount: 13,
      category: "كاميرات"
    },
    {
      id: 29,
      name: "Sony A7 IV",
      price: 30000,
      originalPrice: 35000,
      description: "كاميرا سوني مع معالج BIONZ XR المتطور",
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
      rating: 4.6,
      reviews: 123,
      inStock: true,
      discount: 14,
      category: "كاميرات"
    },
    {
      id: 30,
      name: "Nikon Z6 III",
      price: 28000,
      originalPrice: 32000,
      description: "كاميرا نيكون مع شاشة لمس قابلة للطي",
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
      rating: 4.5,
      reviews: 98,
      inStock: true,
      discount: 13,
      category: "كاميرات"
    },

    // أجهزة منزلية ذكية
    {
      id: 31,
      name: "Amazon Echo Dot",
      price: 800,
      originalPrice: 1000,
      description: "مساعد ذكي مع Alexa ومراقب صوتي",
      image: "https://images.unsplash.com/photo-1543512214-318c7553f226?w=400",
      rating: 4.2,
      reviews: 456,
      inStock: true,
      discount: 20,
      category: "منزل ذكي"
    },
    {
      id: 32,
      name: "Google Nest Hub",
      price: 1200,
      originalPrice: 1500,
      description: "شاشة ذكية مع Google Assistant",
      image: "https://images.unsplash.com/photo-1543512214-318c7553f226?w=400",
      rating: 4.3,
      reviews: 234,
      inStock: true,
      discount: 20,
      category: "منزل ذكي"
    },
    {
      id: 33,
      name: "Philips Hue Starter Kit",
      price: 2000,
      originalPrice: 2500,
      description: "إضاءة ذكية مع تطبيق التحكم",
      image: "https://images.unsplash.com/photo-1543512214-318c7553f226?w=400",
      rating: 4.4,
      reviews: 178,
      inStock: true,
      discount: 20,
      category: "منزل ذكي"
    },

    // ألعاب
    {
      id: 34,
      name: "PlayStation 5",
      price: 15000,
      originalPrice: 18000,
      description: "جهاز ألعاب سوني مع معالج AMD Zen 2",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400",
      rating: 4.8,
      reviews: 567,
      inStock: true,
      discount: 17,
      category: "ألعاب"
    },
    {
      id: 35,
      name: "Xbox Series X",
      price: 14000,
      originalPrice: 17000,
      description: "جهاز ألعاب مايكروسوفت مع 4K Gaming",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400",
      rating: 4.7,
      reviews: 423,
      inStock: true,
      discount: 18,
      category: "ألعاب"
    },
    {
      id: 36,
      name: "Nintendo Switch OLED",
      price: 8000,
      originalPrice: 9500,
      description: "جهاز ألعاب نينتندو مع شاشة OLED محسنة",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400",
      rating: 4.6,
      reviews: 345,
      inStock: true,
      discount: 16,
      category: "ألعاب"
    }
  ];

  const categories = language === 'ar' 
    ? ['الكل', 'هواتف', 'لابتوب', 'سماعات', 'تابلت', 'ساعات', 'كاميرات', 'منزل ذكي', 'ألعاب']
    : ['All', 'Phones', 'Laptops', 'Headphones', 'Tablets', 'Watches', 'Cameras', 'Smart Home', 'Gaming'];

  const toggleLanguage = () => {
    const newLanguage = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLanguage);
    setLanguageState(newLanguage);
    // Update document direction
    document.documentElement.dir = newLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLanguage;
  };

  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      
      // Add highlight effect
      productsSection.classList.add('highlighted');
      setTimeout(() => {
        productsSection.classList.remove('highlighted');
      }, 2000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    // Set initial document direction and language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setShowBackToTop(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {...product, quantity: 1}]);
    }
    setSuccessMessage(getTranslation(language, 'addedToCart'));
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = {
      email: formData.get('email'),
      name: formData.get('name'),
      phone: formData.get('phone')
    };
    setUser(userData);
    setIsLoggedIn(true);
    setShowAccount(false);
    setSuccessMessage(getTranslation(language, 'loginSuccess'));
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setShowAccount(false);
    setSuccessMessage(getTranslation(language, 'logoutSuccess'));
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (!paymentMethod) {
      setErrorMessage(getTranslation(language, 'selectPaymentMethod'));
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }
    
    // محاكاة عملية الدفع
    setTimeout(() => {
      setShowPayment(false);
      setCart([]);
      setSuccessMessage(getTranslation(language, 'paymentSuccess'));
      setTimeout(() => setSuccessMessage(''), 5000);
    }, 2000);
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating));
  };

  return (
    <div className="app">
      {/* Success/Error Messages */}
      {successMessage && <div className="success-message">{successMessage}</div>}
      {errorMessage && <div className="error-message">{errorMessage}</div>}

      {/* Header */}
      <div className="header">
        <div className="header-content">
          <h1 className="logo">{getTranslation(language, 'storeName')}</h1>
          <input 
            type="text" 
            placeholder={getTranslation(language, 'searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <div className="header-actions">
            <button 
              className="language-toggle"
              onClick={toggleLanguage}
              title={language === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            >
              {language === 'ar' ? '🇺🇸 EN' : '🇪🇬 عربي'}
            </button>
            <div className="cart-icon" onClick={() => setShowCart(true)}>
              🛒
              {cart.length > 0 && (
                <span className="cart-badge">{cart.length}</span>
              )}
            </div>
            <button 
              className="login-btn"
              onClick={() => setShowAccount(true)}
            >
              {isLoggedIn ? user?.name : getTranslation(language, 'login')}
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <h2>{getTranslation(language, 'heroTitle')}</h2>
          <p>{getTranslation(language, 'heroSubtitle')}</p>
          <button className="shop-now-btn" onClick={scrollToProducts}>
            {getTranslation(language, 'shopNow')} 🛍
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">🚚</div>
            <h3 className="feature-title">{getTranslation(language, 'freeShipping')}</h3>
            <p className="feature-desc">{getTranslation(language, 'freeShippingDesc')}</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔒</div>
            <h3 className="feature-title">{getTranslation(language, 'securePayment')}</h3>
            <p className="feature-desc">{getTranslation(language, 'securePaymentDesc')}</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">↩</div>
            <h3 className="feature-title">{getTranslation(language, 'easyReturn')}</h3>
            <p className="feature-desc">{getTranslation(language, 'easyReturnDesc')}</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🎧</div>
            <h3 className="feature-title">{getTranslation(language, 'support247')}</h3>
            <p className="feature-desc">{getTranslation(language, 'support247Desc')}</p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div id="products" className="products-container">
        <div className="products-wrapper">
          <div className="products-title">
            <h3>{getTranslation(language, 'featuredProducts')}</h3>
            <div className="title-underline"></div>
          </div>
          
          {/* Filters */}
          <div className="filters">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                {/* Discount Badge */}
                {product.discount && (
                  <div className="discount-badge">
                    -{product.discount}%
                  </div>
                )}

                {/* Product Image */}
                <div className="product-image">
                  <img 
                    src={product.image} 
                    alt={product.name}
                  />
                  {!product.inStock && (
                    <div className="out-of-stock-overlay">
                      <span className="out-of-stock-text">
                        {getTranslation(language, 'outOfStock')}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Product Name */}
                <h4 className="product-name">
                  {product.name}
                </h4>
                
                {/* Description */}
                <p className="product-description">
                  {product.description}
                </p>
                
                {/* Rating */}
                <div className="product-rating">
                  <span className="stars">
                    {renderStars(product.rating)}
                  </span>
                  <span className="rating-text">
                    {product.rating} ({product.reviews} {getTranslation(language, 'reviews')})
                  </span>
                </div>

                {/* Price */}
                <div className="product-price">
                  <div>
                    <span className="current-price">
                      {product.price.toLocaleString()}
                    </span>
                    <span className="currency"> {getTranslation(language, 'currency')}</span>
                  </div>
                  <span className="original-price">
                    {product.originalPrice.toLocaleString()} {getTranslation(language, 'currency')}
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button 
                  onClick={() => product.inStock && addToCart(product)}
                  disabled={!product.inStock}
                  className="add-to-cart-btn"
                >
                  {product.inStock ? `${getTranslation(language, 'addToCart')} 🛒` : `${getTranslation(language, 'outOfStock')} ❌`}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="cart-modal" onClick={() => setShowCart(false)}>
          <div className="cart-content" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3 className="cart-title">{getTranslation(language, 'cartTitle')}</h3>
              <button className="close-cart" onClick={() => setShowCart(false)}>×</button>
            </div>
            
            {cart.length === 0 ? (
              <div className="empty-cart">{getTranslation(language, 'emptyCart')}</div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-details">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-price">
                        {item.price.toLocaleString()} ج.م
                      </div>
                    </div>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >-</button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >+</button>
                    </div>
                    <button 
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      {getTranslation(language, 'remove')}
                    </button>
                  </div>
                ))}
                
                <div className="cart-total">
                  <div className="total-amount">
                    {getTranslation(language, 'total')}: {getTotalPrice().toLocaleString()} {getTranslation(language, 'currency')}
                  </div>
                  <button 
                    className="checkout-btn"
                    onClick={() => {
                      setShowCart(false);
                      setShowPayment(true);
                    }}
                  >
                    {getTranslation(language, 'checkout')}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <div className="payment-modal" onClick={() => setShowPayment(false)}>
          <div className="payment-content" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3 className="cart-title">{getTranslation(language, 'paymentTitle')}</h3>
              <button className="close-cart" onClick={() => setShowPayment(false)}>×</button>
            </div>
            
            <form onSubmit={handlePayment} className="payment-form">
              <div className="form-group">
                <label className="form-label">{getTranslation(language, 'fullName')}</label>
                <input 
                  type="text" 
                  className="form-input"
                  value={paymentInfo.name}
                  onChange={(e) => setPaymentInfo({...paymentInfo, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">{getTranslation(language, 'phone')}</label>
                <input 
                  type="tel" 
                  className="form-input"
                  value={paymentInfo.phone}
                  onChange={(e) => setPaymentInfo({...paymentInfo, phone: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">{getTranslation(language, 'address')}</label>
                <textarea 
                  className="form-input"
                  value={paymentInfo.address}
                  onChange={(e) => setPaymentInfo({...paymentInfo, address: e.target.value})}
                  required
                  rows="3"
                />
              </div>
              
              <div className="payment-methods">
                <div 
                  className={`payment-method ${paymentMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <div className="payment-method-icon">💳</div>
                  <div className="payment-method-name">{getTranslation(language, 'creditCard')}</div>
                </div>
                <div 
                  className={`payment-method ${paymentMethod === 'cash' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('cash')}
                >
                  <div className="payment-method-icon">💵</div>
                  <div className="payment-method-name">{getTranslation(language, 'cashOnDelivery')}</div>
                </div>
                <div 
                  className={`payment-method ${paymentMethod === 'bank' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('bank')}
                >
                  <div className="payment-method-icon">🏦</div>
                  <div className="payment-method-name">{getTranslation(language, 'bankTransfer')}</div>
                </div>
              </div>
              
              {paymentMethod === 'card' && (
                <>
                  <div className="form-group">
                    <label className="form-label">{getTranslation(language, 'cardNumber')}</label>
                    <input 
                      type="text" 
                      className="form-input"
                      value={paymentInfo.cardNumber}
                      onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div style={{display: 'flex', gap: '1rem'}}>
                    <div className="form-group" style={{flex: 1}}>
                      <label className="form-label">{getTranslation(language, 'expiryDate')}</label>
                      <input 
                        type="text" 
                        className="form-input"
                        value={paymentInfo.expiryDate}
                        onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: e.target.value})}
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="form-group" style={{flex: 1}}>
                      <label className="form-label">{getTranslation(language, 'cvv')}</label>
                      <input 
                        type="text" 
                        className="form-input"
                        value={paymentInfo.cvv}
                        onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
                        placeholder="123"
                      />
                    </div>
                  </div>
                </>
              )}
              
              <div className="cart-total">
                <div className="total-amount">
                  {getTranslation(language, 'total')}: {getTotalPrice().toLocaleString()} {getTranslation(language, 'currency')}
                </div>
                <button type="submit" className="checkout-btn">
                  {getTranslation(language, 'confirmOrder')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Account Modal */}
      {showAccount && (
        <div className="account-modal" onClick={() => setShowAccount(false)}>
          <div className="account-content" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3 className="cart-title">{isLoggedIn ? getTranslation(language, 'myAccount') : getTranslation(language, 'accountTitle')}</h3>
              <button className="close-cart" onClick={() => setShowAccount(false)}>×</button>
            </div>
            
            {isLoggedIn ? (
              <div>
                <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                  <div style={{fontSize: '4rem', marginBottom: '1rem'}}>👤</div>
                  <h4 style={{color: '#92400e', marginBottom: '0.5rem'}}>{getTranslation(language, 'welcome')} {user?.name}</h4>
                  <p style={{color: '#b45309'}}>{user?.email}</p>
                </div>
                <button className="checkout-btn" onClick={handleLogout}>
                  {getTranslation(language, 'logout')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label className="form-label">{getTranslation(language, 'fullName')}</label>
                  <input 
                    type="text" 
                    name="name"
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{getTranslation(language, 'email')}</label>
                  <input 
                    type="email" 
                    name="email"
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{getTranslation(language, 'phone')}</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="form-input"
                    required
                  />
                </div>
                <button type="submit" className="checkout-btn">
                  {getTranslation(language, 'login')}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Back to Top Button */}
      <button 
        className={`back-to-top ${showBackToTop ? 'show' : ''}`}
        onClick={scrollToTop}
        title={language === 'ar' ? 'العودة للأعلى' : 'Back to Top'}
      >
        ↑
      </button>
    </div>
  );
};

export default App;