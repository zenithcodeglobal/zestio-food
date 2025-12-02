"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
import { ShoppingCart, X, LogOut, ChevronDown, ChevronUp } from "lucide-react";

// Define types for our food items and cart
interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  discount?: string;
}

interface CartItem extends FoodItem {
  quantity: number;
}

interface UserData {
  name: string;
  email: string;
  password: string;
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
  });

  // Authentication states
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [authError, setAuthError] = useState("");
  const [signInData, setSignInData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Ref for user dropdown
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Mock user database
  const [users, setUsers] = useState<UserData[]>([
    { name: "John Doe", email: "john@example.com", password: "password123" },
  ]);

  // Popular food items data
  const popularItems: FoodItem[] = [
    {
      id: "four-cheese-pizza",
      name: "Four Cheese Pizza",
      description: "Free Delivery for first order",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "margherita-pizza",
      name: "Margherita Pizza",
      description: "Flats 10% discount on Sunday",
      price: 12.99,
      image:
        "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=2070&auto=format&fit=crop",
      discount: "10% off on Sunday",
    },
    {
      id: "hot-dog",
      name: "Hot Dog",
      description: "Get 20% off on your order",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1541214113241-21578d2d9b62?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      discount: "20% off",
    },
    {
      id: "burger-king",
      name: "Burger King",
      description: "Free Delivery for first order",
      price: 10.99,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop",
    },
  ];

  // Service items data
  const serviceItems: FoodItem[] = [
    {
      id: "espresso",
      name: "Espresso",
      description: "Rich and aromatic coffee",
      price: 3.99,
      image:
        "https://images.unsplash.com/photo-1502462041640-b3d7e50d0662?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: "double-burger",
      name: "Double Burger",
      description: "Juicy double patty burger",
      price: 9.99,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop",
    },
    {
      id: "hawaiian-pizza",
      name: "Hawaiian Pizza",
      description: "Sweet and savory pizza",
      price: 13.99,
      image:
        "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "pepperoni-pizza",
      name: "Pepperoni Pizza",
      description: "Classic pepperoni pizza",
      price: 12.99,
      image:
        "https://images.unsplash.com/photo-1672246934698-d8560bb6d46d?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  // Close user menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Update cart count whenever cart changes
  useEffect(() => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(count);
  }, [cart]);

  // Prevent scrolling when modals are open
  useEffect(() => {
    if (isSignInOpen || isSignUpOpen || isCheckoutOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSignInOpen, isSignUpOpen, isCheckoutOpen]);

  useEffect(() => {
    function onScroll() {
      setShowScrollTop(window.scrollY > 200);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Add item to cart
  const addToCart = (item: FoodItem) => {
    setCart((prevCart) => {
      // Check if item already exists in cart
      const existingItemIndex = prevCart.findIndex(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItemIndex >= 0) {
        // Item exists, increase quantity
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += 1;
        return updatedCart;
      } else {
        // Item doesn't exist, add new item
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });

    // Show cart after adding item
    setIsCartOpen(true);
  };

  // Remove item from cart
  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  // Update item quantity
  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Calculate total price
  const calculateTotal = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  // Handle checkout submission
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would process payment here

    // Simulate processing
    setTimeout(() => {
      setIsOrderSuccess(true);

      // Reset after showing success message
      setTimeout(() => {
        setIsOrderSuccess(false);
        setIsCheckoutOpen(false);
        setCart([]);
        setCardDetails({
          cardNumber: "",
          cardHolder: "",
          expiryDate: "",
          cvv: "",
        });
      }, 3000);
    }, 1500);
  };

  // Handle input change for checkout
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle sign in input change
  const handleSignInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignInData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle sign up input change
  const handleSignUpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignUpData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle sign in submission
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    // Find user with matching email
    const user = users.find((u) => u.email === signInData.email);

    if (!user) {
      setAuthError("User not found");
      return;
    }

    if (user.password !== signInData.password) {
      setAuthError("Invalid password");
      return;
    }

    // Successful login
    setCurrentUser(user);
    setIsSignInOpen(false);
    setSignInData({ email: "", password: "" });
  };

  // Handle sign up submission
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    // Validate passwords match
    if (signUpData.password !== signUpData.confirmPassword) {
      setAuthError("Passwords do not match");
      return;
    }

    // Check if email already exists
    if (users.some((u) => u.email === signUpData.email)) {
      setAuthError("Email already in use");
      return;
    }

    // Create new user
    const newUser = {
      name: signUpData.name,
      email: signUpData.email,
      password: signUpData.password,
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsSignUpOpen(false);
    setSignUpData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  // Handle logout
  const handleLogout = () => {
    setCurrentUser(null);
    setIsUserMenuOpen(false);
  };

  // Handle newsletter submission
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newsletterEmail) return;

    // Simulate API call
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);

      // Reset after 5 seconds
      setTimeout(() => {
        setIsSubscribed(false);
        setNewsletterEmail("");
      }, 5000);
    }, 1500);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div
      className="min-h-screen font-poppins"
      style={{
        backgroundColor: isDarkMode ? "#121212" : "",
        color: isDarkMode ? "#ffffff" : "",
      }}
    >
      {/* CSS Styles */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

        :root {
          --foreground-rgb: 0, 0, 0;
          --background-rgb: 255, 255, 255;
        }

        body {
          color: rgb(var(--foreground-rgb));
          background: rgb(var(--background-rgb));
          font-family: "Poppins", sans-serif;
          margin: 0;
          padding: 0;
        }

        * {
          box-sizing: border-box;
        }

        button {
          cursor: pointer;
        }

        .cart-overlay {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          max-width: 400px;
          background: white;
          box-shadow: -5px 0 20px rgba(0, 0, 0, 0.12);
          z-index: 50;
          transform: translateX(100%);
          transition: transform 0.3s ease;
          border-left: 1px solid #f0f0f0;
          border-top-left-radius: 16px;
          border-bottom-left-radius: 16px;
          overflow: hidden;
        }

        .cart-overlay.open {
          transform: translateX(0);
        }

        .dark-mode .cart-overlay {
          background: #1e1e1e;
          color: #ffffff;
          box-shadow: -5px 0 20px rgba(0, 0, 0, 0.35);
          border-left-color: #333333;
        }

        .cart-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 40;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .cart-backdrop.open {
          opacity: 1;
          pointer-events: all;
        }

        .scroll-top {
          opacity: 0;
          pointer-events: none;
          transform: translateY(8px) scale(0.95);
          transition: opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }

        .scroll-top.show {
          opacity: 1;
          pointer-events: all;
          transform: translateY(0) scale(1);
        }

        .dark-mode .scroll-top {
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
        }

        .cart-header {
          position: sticky;
          top: 0;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid #eeeeee;
          z-index: 1;
        }

        .dark-mode .cart-header {
          background: rgba(30, 30, 30, 0.9);
          border-bottom-color: #333333;
        }

        .cart-footer {
          position: sticky;
          bottom: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          border-top: 1px solid #eeeeee;
          box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.08);
        }

        .dark-mode .cart-footer {
          background: rgba(30, 30, 30, 0.95);
          border-top-color: #333333;
          box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.25);
        }

        .cart-item {
          display: grid;
          grid-template-columns: 64px 1fr auto;
          gap: 12px;
          align-items: center;
          padding: 12px;
          border-radius: 12px;
          background: #f9fafb;
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .cart-item:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        }

        .dark-mode .cart-item {
          background: #262626;
          box-shadow: none;
        }

        .qty-control {
          display: inline-flex;
          align-items: center;
          border-radius: 9999px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          overflow: hidden;
        }

        .dark-mode .qty-control {
          border-color: #444444;
          background: #1f1f1f;
        }

        .qty-btn {
          width: 32px;
          height: 32px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 500;
          color: #111827;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .qty-btn:hover {
          background: #f3f4f6;
        }

        .dark-mode .qty-btn {
          color: #e5e7eb;
        }

        .dark-mode .qty-btn:hover {
          background: #333333;
        }

        .qty-count {
          padding: 0 10px;
          font-weight: 600;
        }

        .remove-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 9999px;
          color: #9ca3af;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .remove-btn:hover {
          background: #f3f4f6;
          color: #6b7280;
        }

        .dark-mode .remove-btn:hover {
          background: #333333;
          color: #d1d5db;
        }

        .icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          color: #111827;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .icon-btn:hover {
          background: #f3f4f6;
        }

        .dark-mode .icon-btn {
          color: #e5e7eb;
        }

        .dark-mode .icon-btn:hover {
          background: #333333;
        }

        .price {
          font-weight: 700;
        }

        .popular-item {
          position: relative;
          overflow: hidden;
          border-radius: 1rem;
          transition: transform 0.3s ease;
        }

        .popular-item:hover {
          transform: translateY(-5px);
        }

        .popular-item::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to top,
            rgba(0, 0, 0, 0.8) 0%,
            rgba(0, 0, 0, 0.4) 40%,
            rgba(0, 0, 0, 0) 100%
          );
          z-index: 1;
        }

        .popular-item-content {
          position: relative;
          z-index: 2;
        }

        .user-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 0.5rem;
          width: 200px;
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          z-index: 30;
          overflow: hidden;
          opacity: 0;
          transform: translateY(-10px);
          pointer-events: none;
          transition: all 0.2s ease;
        }

        .user-dropdown.open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }

        /* Newsletter animations */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeOut {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(-10px);
          }
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }

        .newsletter-form {
          animation: fadeIn 0.5s ease forwards;
        }

        .newsletter-success {
          animation: fadeIn 0.5s ease forwards;
        }

        .newsletter-success .check-icon {
          animation: pulse 1s ease infinite;
        }

        .newsletter-input {
          transition: all 0.3s ease;
        }

        .newsletter-input:focus {
          box-shadow: 0 0 0 3px rgba(255, 87, 34, 0.3);
        }

        .newsletter-button {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .newsletter-button:hover {
          transform: translateY(-2px);
        }

        .newsletter-button:active {
          transform: translateY(0);
        }

        .newsletter-button::after {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          width: 5px;
          height: 5px;
          background: rgba(255, 255, 255, 0.5);
          opacity: 0;
          border-radius: 100%;
          transform: scale(1, 1) translate(-50%, -50%);
          transform-origin: 50% 50%;
        }

        .newsletter-button:focus:not(:active)::after {
          animation: ripple 1s ease-out;
        }

        @keyframes ripple {
          0% {
            transform: scale(0, 0);
            opacity: 0.5;
          }
          100% {
            transform: scale(20, 20);
            opacity: 0;
          }
        }

        /* Dark mode placeholder styling */
        .checkout-input::placeholder {
          color: #9ca3af;
          opacity: ${isDarkMode ? "0.7" : "1"};
        }
      `}</style>

      {/* Navigation */}
      <nav
        className="container mx-auto px-4 py-6"
        style={{
          backgroundColor: isDarkMode ? "#121212" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="h-12 w-12 rounded-full bg-orange-500 flex items-center justify-center mr-2">
              <img
                src="https://img.icons8.com/ios/50/ffffff/knife-and-spatchula.png"
                alt="Zestio Logo"
                className="h-6 w-6"
                loading="lazy"
              />
            </div>
            <span className="text-2xl font-bold">
              Zest<span className="text-orange-500">io</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-orange-500 hover:text-orange-600"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-orange-500"
              style={{
                color: isDarkMode ? "#ffffff" : "",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
              onMouseOut={(e) =>
                (e.currentTarget.style.color = isDarkMode ? "#ffffff" : "")
              }
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector(".container.mx-auto.px-4.py-16.bg-gray-50")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Services
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-orange-500"
              style={{
                color: isDarkMode ? "#ffffff" : "",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
              onMouseOut={(e) =>
                (e.currentTarget.style.color = isDarkMode ? "#ffffff" : "")
              }
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("popular-items")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Foods
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-orange-500"
              style={{
                color: isDarkMode ? "#ffffff" : "",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
              onMouseOut={(e) =>
                (e.currentTarget.style.color = isDarkMode ? "#ffffff" : "")
              }
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector(".bg-gray-50.pt-20.pb-12")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-orange-500"
              style={{
                color: isDarkMode ? "#ffffff" : "",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#ff5722")}
              onMouseOut={(e) =>
                (e.currentTarget.style.color = isDarkMode ? "#ffffff" : "")
              }
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector(".container.mx-auto.px-4.py-16.bg-white")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              About
            </a>
          </div>

          {/* Auth Buttons & Cart */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              className="flex items-center justify-center p-2 text-gray-700 hover:text-orange-500 relative"
              onClick={toggleDarkMode}
              aria-label={
                isDarkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              style={{
                color: isDarkMode ? "#e0e0e0" : "",
              }}
            >
              {isDarkMode ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
            <button
              className="flex items-center justify-center p-2 text-gray-700 hover:text-orange-500 relative"
              onClick={() => setIsCartOpen(true)}
              style={{
                color: isDarkMode ? "#e0e0e0" : "",
              }}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {currentUser ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-full hover:border-orange-500 hover:text-orange-500 transition-colors"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  <span>{currentUser.name}</span>
                  <ChevronDown size={16} />
                </button>

                <div
                  className={`user-dropdown ${isUserMenuOpen ? "open" : ""}`}
                >
                  <div className="p-4 border-b border-gray-100">
                    <p className="font-medium">{currentUser.name}</p>
                    <p className="text-sm text-gray-500">{currentUser.email}</p>
                  </div>
                  <button
                    className="flex items-center w-full px-4 py-3 text-left hover:bg-gray-50"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} className="mr-2" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button
                  className="px-6 py-2 border border-gray-300 rounded-full hover:border-orange-500 hover:text-orange-500 transition-colors"
                  onClick={() => setIsSignInOpen(true)}
                >
                  Sign In
                </button>
                <button
                  className="px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
                  onClick={() => setIsSignUpOpen(true)}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              className="flex items-center justify-center p-2 text-gray-700 hover:text-orange-500 relative"
              onClick={toggleDarkMode}
              aria-label={
                isDarkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              style={{
                color: isDarkMode ? "#e0e0e0" : "",
              }}
            >
              {isDarkMode ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
            <button
              className="flex items-center justify-center p-2 text-gray-700 hover:text-orange-500 relative"
              onClick={() => setIsCartOpen(true)}
              style={{
                color: isDarkMode ? "#e0e0e0" : "",
              }}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <a
                href="#"
                className="text-orange-500 hover:text-orange-600"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Home
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-orange-500"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document
                    .querySelector(".container.mx-auto.px-4.py-16.bg-white")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                About
              </a>
            </div>
            <div className="mt-4 flex flex-col space-y-3">
              {currentUser ? (
                <>
                  <div className="px-2 py-2 border-t border-gray-200">
                    <p className="font-medium">{currentUser.name}</p>
                    <p className="text-sm text-gray-500">{currentUser.email}</p>
                  </div>
                  <button
                    className="flex items-center text-left hover:text-orange-500"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} className="mr-2" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="px-6 py-2 border border-gray-300 rounded-full hover:border-orange-500 hover:text-orange-500 transition-colors"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsSignInOpen(true);
                    }}
                  >
                    Sign In
                  </button>
                  <button
                    className="px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsSignUpOpen(true);
                    }}
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        className="container mx-auto px-4 py-12 md:py-20"
        style={{
          backgroundColor: isDarkMode ? "#121212" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="mt-[-2rem] md:mt-[-3rem]">
            <div className="flex items-center mb-6">
              <div className="h-px w-8 bg-gray-300 mr-3"></div>
              <span
                className="text-gray-500 uppercase tracking-wider text-sm"
                style={{ color: isDarkMode ? "#e0e0e0" : "" }}
              >
                Fresh & Delicious
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Flavor That <span className="text-orange-500">Finds</span> You
            </h1>
            <p
              className="text-gray-600 mb-8 max-w-lg"
              style={{
                color: isDarkMode ? "#e0e0e0" : "",
              }}
            >
              A delicious experience, from our kitchen to your table.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="px-8 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
                onClick={() => {
                  // Scroll to popular items section
                  document
                    .getElementById("popular-items")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Order Now
              </button>
              <button
                className="px-8 py-3 border border-gray-300 rounded-full hover:border-orange-500 hover:text-orange-500 transition-colors"
                onClick={() => {
                  // Scroll to the Newsletter section with smooth animation
                  document
                    .getElementById("newsletter")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            {/* Main Food Image */}
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=2581&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Delicious Pizza"
                className="w-full h-auto max-h-[500px] object-cover rounded-3xl"
              />
            </div>

            {/* Delivery Badge */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 z-20 bg-orange-500 text-white px-6 py-3 rounded-xl flex items-center">
              <div className="bg-white p-2 rounded-full mr-3">
                <img
                  src="https://img.icons8.com/ios/50/ff5722/delivery--v1.png"
                  alt="Delivery"
                  className="h-5 w-5"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="font-medium">Delivery</div>
                <div className="text-sm">20 min</div>
              </div>
            </div>

            {/* Customer Review */}
            <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 bg-white p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="flex -space-x-2">
                    <img
                      src="https://randomuser.me/api/portraits/men/32.jpg"
                      alt="Customer"
                      className="h-8 w-8 rounded-full border-2 border-white"
                      loading="lazy"
                    />
                    <img
                      src="https://randomuser.me/api/portraits/women/44.jpg"
                      alt="Customer"
                      className="h-8 w-8 rounded-full border-2 border-white"
                      loading="lazy"
                    />
                    <img
                      src="https://randomuser.me/api/portraits/men/86.jpg"
                      alt="Customer"
                      className="h-8 w-8 rounded-full border-2 border-white"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="font-medium text-sm">Our Happy Customer</div>
                <div className="flex items-center justify-center mt-1">
                  <svg
                    className="w-4 h-4 text-orange-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-medium ml-1">4.9</span>
                  <span className="text-xs text-gray-500 ml-1">
                    (1.4k Review)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Items Section */}
      <section
        id="popular-items"
        className="container mx-auto px-4 py-16"
        style={{
          backgroundColor: isDarkMode ? "#121212" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-orange-500">Popular</span> Items
          </h2>
        </div>
        <p
          className="text-gray-600 mb-10 max-w-2xl"
          style={{ color: isDarkMode ? "#e0e0e0" : "" }}
        >
          Try our popular items, crafted with fresh, irresistible flavors.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {popularItems.map((item) => (
            <div
              key={item.id}
              className="popular-item h-64 md:h-72 bg-gray-900 rounded-xl overflow-hidden"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="popular-item-content h-full flex flex-col justify-end p-6">
                <h3 className="text-white text-2xl font-bold mb-1">
                  {item.name}
                </h3>
                <p className="text-gray-200 mb-4">{item.description}</p>
                <button
                  className="bg-orange-500 text-white px-6 py-3 rounded-full w-max hover:bg-orange-600 transition-colors"
                  onClick={() => addToCart(item)}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section
        className="container mx-auto px-4 py-16 bg-white"
        style={{
          backgroundColor: isDarkMode ? "#1e1e1e" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left side - Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571839040405-c5d2f471ad2d?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Delicious food preparation"
                className="w-full h-auto object-cover rounded-3xl"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="lg:pl-8">
            <div className="flex items-center mb-4">
              <div className="h-px w-8 bg-gray-300 mr-3"></div>
              <span
                className="text-gray-500 uppercase tracking-wider text-sm"
                style={{ color: isDarkMode ? "#e0e0e0" : "" }}
              >
                ABOUT US
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Crafted for Cravings,
              <br />
              Built for <span className="text-orange-500">Excellence</span>
            </h2>

            <p
              className="text-gray-600 mb-8 text-lg"
              style={{ color: isDarkMode ? "#e0e0e0" : "" }}
            >
              Every dish begins with passion and the freshest ingredients.
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-6 w-6 rounded-full bg-orange-500 flex items-center justify-center">
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <p className="ml-3 text-lg">Speed Meets Flavor</p>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-6 w-6 rounded-full bg-orange-500 flex items-center justify-center">
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <p className="ml-3 text-lg">Freshness You Can Savor</p>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="h-6 w-6 rounded-full bg-orange-500 flex items-center justify-center">
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <p className="ml-3 text-lg">
                  Make Sundays Special with 10% Off Everything
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section
        className="container mx-auto px-4 py-16 bg-gray-50"
        style={{
          backgroundColor: isDarkMode ? "#1a1a1a" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="h-px w-8 bg-gray-300 mr-3"></div>
            <span
              className="text-gray-500 uppercase tracking-wider text-sm"
              style={{ color: isDarkMode ? "#e0e0e0" : "" }}
            >
              OUR SERVICES
            </span>
            <div className="h-px w-8 bg-gray-300 ml-3"></div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bringing Quality and
            <br />
            Convenience to <span className="text-orange-500">Your Table</span>
          </h2>

          <p
            className="text-gray-600 max-w-3xl mx-auto mb-12"
            style={{ color: isDarkMode ? "#e0e0e0" : "" }}
          >
            Our services include fast meal delivery, personalized catering, and
            more, all crafted with fresh ingredients.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
            {/* Coffee Item */}
            <div className="flex flex-col items-center">
              <div className="relative mb-6">
                <div className="w-64 h-64 rounded-full bg-yellow-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 border-4 border-dashed border-yellow-400 rounded-full opacity-50"></div>
                  <img
                    src="https://images.unsplash.com/photo-1502462041640-b3d7e50d0662?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Coffee Cup"
                    className="w-48 h-48 object-cover rounded-full"
                    loading="lazy"
                  />
                  <div className="absolute top-0 right-0 w-16 h-32 bg-yellow-200 rounded-full -mr-8 -mt-4 transform rotate-45"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-32 bg-red-300 rounded-full -ml-8 -mb-4 transform -rotate-45"></div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Espresso</h3>
              <button
                className="px-8 py-3 bg-yellow-400 text-black rounded-full hover:bg-yellow-500 transition-colors flex items-center"
                onClick={() => addToCart(serviceItems[0])}
              >
                Order Now
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Burger Item */}
            <div className="flex flex-col items-center">
              <div className="relative mb-6">
                <div className="w-64 h-64 rounded-full bg-orange-500 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 border-4 border-dashed border-orange-600 rounded-full opacity-50"></div>
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop"
                    alt="Double Burger"
                    className="w-48 h-48 object-cover rounded-full"
                    loading="lazy"
                  />
                  <div className="absolute top-0 right-0 w-16 h-32 bg-orange-400 rounded-full -mr-8 -mt-4 transform rotate-45"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-32 bg-yellow-400 rounded-full -ml-8 -mb-4 transform -rotate-45"></div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Double Burger</h3>
              <button
                className="px-8 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors flex items-center"
                onClick={() => addToCart(serviceItems[1])}
              >
                Order Now
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Hawaiian Pizza Item */}
            <div className="flex flex-col items-center">
              <div className="relative mb-6">
                <div className="w-64 h-64 rounded-full bg-green-500 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 border-4 border-dashed border-green-600 rounded-full opacity-50"></div>
                  <img
                    src="https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=2070&auto=format&fit=crop"
                    alt="Hawaiian Pizza"
                    className="w-48 h-48 object-cover rounded-full"
                    loading="lazy"
                  />
                  <div className="absolute top-0 right-0 w-16 h-32 bg-green-400 rounded-full -mr-8 -mt-4 transform rotate-45"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-32 bg-orange-400 rounded-full -ml-8 -mb-4 transform -rotate-45"></div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Hawaiian Pizza</h3>
              <button
                className="px-8 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors flex items-center"
                onClick={() => addToCart(serviceItems[2])}
              >
                Order Now
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section
        className="container mx-auto px-4 py-16 bg-white"
        style={{
          backgroundColor: isDarkMode ? "#1e1e1e" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="flex items-center mb-6">
              <div className="h-px w-8 bg-gray-300 mr-3"></div>
              <span
                className="text-gray-500 uppercase tracking-wider text-sm"
                style={{ color: isDarkMode ? "#e0e0e0" : "" }}
              >
                TESTIMONIAL
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              What Our Customer
              <br />
              Say About Us
            </h2>

            <div className="relative mb-8">
              <div className="absolute -left-6 -top-6">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 20.0006V40.0006H20V20.0006H6.66667C6.66667 12.6673 12.6667 6.66732 20 6.66732V0.000650883C8.95833 0.000650883 0 8.95898 0 20.0006Z"
                    fill="#FF5722"
                    fillOpacity="0.2"
                  />
                  <path
                    d="M40 6.66732V0.000650883C28.9583 0.000650883 20 8.95898 20 20.0006V40.0006H40V20.0006H26.6667C26.6667 12.6673 32.6667 6.66732 40 6.66732Z"
                    fill="#FF5722"
                    fillOpacity="0.2"
                  />
                </svg>
              </div>

              <p
                className="text-gray-500 text-lg leading-relaxed pl-4"
                style={{ color: isDarkMode ? "#e0e0e0" : "" }}
              >
                "Loved it! Great interface, fast service, and the food was fresh
                and delicious. The delivery guy was awesome too!"
              </p>
            </div>

            <div className="flex items-center">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="w-5 h-5 text-orange-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="ml-2 text-gray-600">5.0</span>
            </div>
          </div>

          {/* Right Content - Testimonial Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Customer Testimonial"
                className="w-full h-auto object-cover rounded-3xl"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <h3 className="text-white text-2xl font-bold">Levi Ackerman</h3>
                <p className="text-gray-300">Manager of MAPPA Studio</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section
        id="newsletter"
        className="container mx-auto px-4 py-16"
        style={{
          backgroundColor: isDarkMode ? "#121212" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div
          className="bg-gray-100 rounded-3xl p-8 md:p-16"
          style={{
            backgroundColor: isDarkMode ? "#1e1e1e" : "",
            color: isDarkMode ? "#ffffff" : "",
          }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Subscribe to{" "}
              <span className="text-orange-500">Our Newsletter</span>
            </h2>
            <p
              className="text-gray-600 mb-10"
              style={{ color: isDarkMode ? "#e0e0e0" : "" }}
            >
              Subscribe to our newsletter for exclusive offers, meal updates,
              and delicious discounts delivered straight to you.
            </p>

            {!isSubscribed ? (
              <form
                onSubmit={handleNewsletterSubmit}
                className="newsletter-form flex flex-col md:flex-row gap-4 max-w-xl mx-auto"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input flex-grow px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="newsletter-button bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-600 transition-colors"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </form>
            ) : (
              <div className="newsletter-success bg-green-50 text-green-700 p-8 rounded-xl max-w-xl mx-auto">
                <div className="check-icon bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  Thanks for subscribing!
                </h3>
                <p>We've sent a confirmation email to your inbox.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section
        className="bg-gray-50 pt-20 pb-12"
        style={{
          backgroundColor: isDarkMode ? "#1a1a1a" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="container mx-auto px-4">
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16"
            style={{ color: isDarkMode ? "#d1d5db" : "" }}
          >
            {/* Logo and About */}
            <div className="pr-6">
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 rounded-full bg-orange-500 flex items-center justify-center mr-2">
                <img
                  src="https://img.icons8.com/ios/50/ffffff/knife-and-spatchula.png"
                  alt="Zestio Logo"
                  className="h-6 w-6"
                  loading="lazy"
                />
                </div>
                <span className="text-2xl font-bold">
                  Zest<span className="text-orange-500">io</span>
                </span>
              </div>
              <p
                className="text-gray-600 mb-6"
                style={{ color: isDarkMode ? "#e0e0e0" : "" }}
              >
                Bringing delicious food right to your doorstep. Enjoy the best
                culinary experience from the comfort of your home.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(
                      "https://facebook.com",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(
                      "https://x.com",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(
                      "https://instagram.com",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(
                      "https://linkedin.com",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="px-6">
              <h3 className="text-lg font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                    onClick={(e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(".container.mx-auto.px-4.py-16.bg-white")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(
                          ".container.mx-auto.px-4.py-16.bg-gray-50"
                        )
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Services
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="pl-6">
              <h3 className="text-lg font-bold mb-6">Contact Info</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg
                    className="w-5 h-5 text-orange-500 mt-1 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    ></path>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                  </svg>
                  <span
                    className="text-gray-600"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    123 Food Street, Cuisine City, FC 98765
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-5 h-5 text-orange-500 mt-1 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    ></path>
                  </svg>
                  <span
                    className="text-gray-600"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    +1 (555) 123-4567
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-5 h-5 text-orange-500 mt-1 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                  <span
                    className="text-gray-600"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    info@zestio.com
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-12"></div>

          {/* Copyright */}
          <div className="text-center">
            <p
              className="text-gray-600 text-lg"
              style={{ color: isDarkMode ? "#e0e0e0" : "" }}
            >
              © {new Date().getFullYear()} Zestio. All rights reserved.
            </p>
          </div>
        </div>
      </section>

      {/* Cart Backdrop */}
      <div
        className={`cart-backdrop ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Cart Sidebar */}
      <div
        className={`cart-overlay ${isCartOpen ? "open" : ""} ${
          isDarkMode ? "dark-mode" : ""
        }`}
        style={{
          backgroundColor: isDarkMode ? "#1e1e1e" : "",
          color: isDarkMode ? "#ffffff" : "",
        }}
      >
        <div className="h-full flex flex-col">
          {/* Cart Header */}
          <div className="cart-header flex items-center justify-between px-4 py-4">
            <h3 className="text-xl font-bold">Your Cart ({cartCount})</h3>
            <button
              className="icon-btn"
              onClick={() => setIsCartOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-grow overflow-auto p-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <ShoppingCart
                  size={64}
                  className="text-gray-300 mb-4"
                  style={{ color: isDarkMode ? "#555555" : "" }}
                />
                <p
                  className="text-gray-500"
                  style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                >
                  Your cart is empty
                </p>
                <button
                  className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
                  onClick={() => {
                    setIsCartOpen(false);
                    document
                      .getElementById("popular-items")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="cart-item"
                  >
                    <div
                      className="w-16 h-16 rounded-lg bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.image})` }}
                    ></div>
                    <div className="flex-grow">
                      <h4 className="font-medium">{item.name}</h4>
                      <div className="flex items-center justify-between mt-2">
                        <div className="qty-control">
                          <button
                            className="qty-btn"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="qty-count">{item.quantity}</span>
                          <button
                            className="qty-btn"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <span className="price">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="cart-footer p-4">
              <div className="flex justify-between mb-4">
                <span className="font-medium">Subtotal</span>
                <span className="font-bold">${calculateTotal()}</span>
              </div>
              <button
                className="w-full py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
                onClick={() => setIsCheckoutOpen(true)}
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <>
          <div
            className="fixed inset-0 bg-opacity-30 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => !isOrderSuccess && setIsCheckoutOpen(false)}
          >
            <div
              className="bg-white bg-opacity-80 backdrop-filter backdrop-blur-sm rounded-xl p-6 w-full max-w-md relative shadow-xl border border-white border-opacity-20"
              style={{
                boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                backgroundColor: isDarkMode
                  ? "rgba(30, 30, 30, 0.8)"
                  : "rgba(255, 255, 255, 0.8)",
                color: isDarkMode ? "#ffffff" : "",
                borderColor: isDarkMode
                  ? "rgba(50, 50, 50, 0.3)"
                  : "rgba(255, 255, 255, 0.2)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {isOrderSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    Order Placed Successfully!
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Your delicious food is on the way.
                  </p>
                </div>
              ) : (
                <>
                  <button
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                    onClick={() => setIsCheckoutOpen(false)}
                  >
                    <X size={20} />
                  </button>
                  <h3 className="text-xl font-bold mb-6">Checkout</h3>
                  <form onSubmit={handleCheckout}>
                    <div className="space-y-4">
                      <div>
                        <label
                          className="block text-sm font-medium text-gray-700 mb-1"
                          style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                        >
                          Card Number
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 checkout-input"
                          style={{
                            backgroundColor: isDarkMode ? "#333333" : "",
                            color: isDarkMode ? "#ffffff" : "",
                            borderColor: isDarkMode ? "#555555" : "",
                          }}
                          value={cardDetails.cardNumber}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium text-gray-700 mb-1"
                          style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                        >
                          Card Holder
                        </label>
                        <input
                          type="text"
                          name="cardHolder"
                          placeholder="John Doe"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 checkout-input"
                          style={{
                            backgroundColor: isDarkMode ? "#333333" : "",
                            color: isDarkMode ? "#ffffff" : "",
                            borderColor: isDarkMode ? "#555555" : "",
                          }}
                          value={cardDetails.cardHolder}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label
                            className="block text-sm font-medium text-gray-700 mb-1"
                            style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                          >
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            name="expiryDate"
                            placeholder="MM/YY"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 checkout-input"
                            style={{
                              backgroundColor: isDarkMode ? "#333333" : "",
                              color: isDarkMode ? "#ffffff" : "",
                              borderColor: isDarkMode ? "#555555" : "",
                            }}
                            value={cardDetails.expiryDate}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <label
                            className="block text-sm font-medium text-gray-700 mb-1"
                            style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                          >
                            CVV
                          </label>
                          <input
                            type="text"
                            name="cvv"
                            placeholder="123"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 checkout-input"
                            style={{
                              backgroundColor: isDarkMode ? "#333333" : "",
                              color: isDarkMode ? "#ffffff" : "",
                              borderColor: isDarkMode ? "#555555" : "",
                            }}
                            value={cardDetails.cvv}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="pt-4">
                        <div className="flex justify-between mb-2">
                          <span style={{ color: isDarkMode ? "#e0e0e0" : "" }}>
                            Subtotal
                          </span>
                          <span style={{ color: isDarkMode ? "#e0e0e0" : "" }}>
                            ${calculateTotal()}
                          </span>
                        </div>
                        <div className="flex justify-between mb-2">
                          <span style={{ color: isDarkMode ? "#e0e0e0" : "" }}>
                            Delivery
                          </span>
                          <span style={{ color: isDarkMode ? "#e0e0e0" : "" }}>
                            $2.99
                          </span>
                        </div>
                        <div
                          className="flex justify-between font-bold border-t pt-2 mt-2"
                          style={{ borderColor: isDarkMode ? "#555555" : "" }}
                        >
                          <span>Total</span>
                          <span>
                            $
                            {(
                              Number.parseFloat(calculateTotal()) + 2.99
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors mt-4"
                      >
                        Place Order
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* Sign In Modal */}
      {isSignInOpen && (
        <div
          className="fixed inset-0 bg-opacity-30 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setIsSignInOpen(false)}
        >
          <div
            className="bg-white bg-opacity-80 backdrop-filter backdrop-blur-sm rounded-xl p-6 w-full max-w-md relative shadow-xl border border-white border-opacity-20"
            style={{
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              backgroundColor: isDarkMode
                ? "rgba(30, 30, 30, 0.8)"
                : "rgba(255, 255, 255, 0.8)",
              color: isDarkMode ? "#ffffff" : "",
              borderColor: isDarkMode
                ? "rgba(50, 50, 50, 0.3)"
                : "rgba(255, 255, 255, 0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              onClick={() => setIsSignInOpen(false)}
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold mb-6">Sign In</h3>
            {authError && (
              <div className="bg-red-50 text-red-500 p-3 rounded-md mb-4">
                {authError}
              </div>
            )}
            <form onSubmit={handleSignIn}>
              <div className="space-y-4">
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    style={{
                      backgroundColor: isDarkMode ? "#333333" : "",
                      color: isDarkMode ? "#ffffff" : "",
                      borderColor: isDarkMode ? "#555555" : "",
                    }}
                    value={signInData.email}
                    onChange={handleSignInChange}
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    style={{
                      backgroundColor: isDarkMode ? "#333333" : "",
                      color: isDarkMode ? "#ffffff" : "",
                      borderColor: isDarkMode ? "#555555" : "",
                    }}
                    value={signInData.password}
                    onChange={handleSignInChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors mt-4"
                >
                  Sign In
                </button>
              </div>
            </form>
            <div className="mt-4 text-center">
              <p
                className="text-sm text-gray-600"
                style={{ color: isDarkMode ? "#e0e0e0" : "" }}
              >
                Don't have an account?{" "}
                <button
                  className="text-orange-500 hover:text-orange-600"
                  onClick={() => {
                    setIsSignInOpen(false);
                    setIsSignUpOpen(true);
                  }}
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {isSignUpOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setIsSignUpOpen(false)}
        >
          <div
            className="bg-white bg-opacity-80 backdrop-filter backdrop-blur-sm rounded-xl p-6 w-full max-w-md relative shadow-xl border border-white border-opacity-20"
            style={{
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              backgroundColor: isDarkMode
                ? "rgba(30, 30, 30, 0.8)"
                : "rgba(255, 255, 255, 0.8)",
              color: isDarkMode ? "#ffffff" : "",
              borderColor: isDarkMode
                ? "rgba(50, 50, 50, 0.3)"
                : "rgba(255, 255, 255, 0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              onClick={() => setIsSignUpOpen(false)}
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold mb-6">Sign Up</h3>
            {authError && (
              <div className="bg-red-50 text-red-500 p-3 rounded-md mb-4">
                {authError}
              </div>
            )}
            <form onSubmit={handleSignUp}>
              <div className="space-y-4">
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    style={{
                      backgroundColor: isDarkMode ? "#333333" : "",
                      color: isDarkMode ? "#ffffff" : "",
                      borderColor: isDarkMode ? "#555555" : "",
                    }}
                    value={signUpData.name}
                    onChange={handleSignUpChange}
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    style={{
                      backgroundColor: isDarkMode ? "#333333" : "",
                      color: isDarkMode ? "#ffffff" : "",
                      borderColor: isDarkMode ? "#555555" : "",
                    }}
                    value={signUpData.email}
                    onChange={handleSignUpChange}
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    style={{
                      backgroundColor: isDarkMode ? "#333333" : "",
                      color: isDarkMode ? "#ffffff" : "",
                      borderColor: isDarkMode ? "#555555" : "",
                    }}
                    value={signUpData.password}
                    onChange={handleSignUpChange}
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-1"
                    style={{ color: isDarkMode ? "#e0e0e0" : "" }}
                  >
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    style={{
                      backgroundColor: isDarkMode ? "#333333" : "",
                      color: isDarkMode ? "#ffffff" : "",
                      borderColor: isDarkMode ? "#555555" : "",
                    }}
                    value={signUpData.confirmPassword}
                    onChange={handleSignUpChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors mt-4"
                >
                  Sign Up
                </button>
              </div>
            </form>
            <div className="mt-4 text-center">
              <p
                className="text-sm text-gray-600"
                style={{ color: isDarkMode ? "#e0e0e0" : "" }}
              >
                Already have an account?{" "}
                <button
                  className="text-orange-500 hover:text-orange-600"
                  onClick={() => {
                    setIsSignUpOpen(false);
                    setIsSignInOpen(true);
                  }}
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
      <button
        className={`scroll-top fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-lg flex items-center justify-center ${showScrollTop ? "show" : ""}`}
        style={{
          boxShadow: isDarkMode
            ? "0 12px 24px rgba(0,0,0,0.35)"
            : "0 12px 24px rgba(255,87,34,0.25)",
        }}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronUp size={20} />
      </button>
    </div>
  );
}
