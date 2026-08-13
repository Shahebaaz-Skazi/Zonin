import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { DEMO_PRELOADED_CART, MOCK_SHOPS, MOCK_SHOP_OWNER, MOCK_RIDER_PROFILE } from '../data/mockData';

const DemoContext = createContext();

export const DemoProvider = ({ children }) => {
  // Navigation view: 'pitch' | 'customer' | 'shopkeeper' | 'delivery'
  const [currentView, setCurrentView] = useState('pitch');
  
  // Customer Cart state
  const [cart, setCart] = useState(DEMO_PRELOADED_CART);
  const [selectedShop, setSelectedShop] = useState(MOCK_SHOPS[0]);
  const [deliverySlot, setDeliverySlot] = useState('ASAP');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  
  // Active Simulated Order State
  const [activeOrder, setActiveOrder] = useState(null);

  // Shopkeeper Online state
  const [shopOnline, setShopOnline] = useState(true);
  
  // Rider Online state
  const [riderOnline, setRiderOnline] = useState(true);

  // Incoming Order 30-Second Auction Timer State
  const [shopTimerSeconds, setShopTimerSeconds] = useState(30);
  const [isShopTimerRunning, setIsShopTimerRunning] = useState(false);

  // Double Delivery Rider State
  const [riderDoubleOrderAccepted, setRiderDoubleOrderAccepted] = useState(false);

  // Shopkeeper Inventory state
  const [inventory, setInventory] = useState([
    { id: 'inv-1', name: 'Aashirvaad Shudh Chakki Atta 5kg', price: 280, stock: 24, available: true, category: 'Atta & Grains' },
    { id: 'inv-2', name: 'Ganesh Fresh Chakki Atta 5kg', price: 245, stock: 40, available: true, category: 'Atta & Grains' },
    { id: 'inv-3', name: 'Tata Sampann Toor Dal 1kg', price: 158, stock: 18, available: true, category: 'Dals & Pulses' },
    { id: 'inv-4', name: 'Loose Yellow Moong Dal 500g', price: 48, stock: 4, available: true, category: 'Dals & Pulses' },
    { id: 'inv-5', name: 'MDH Garam Masala 100g', price: 82, stock: 30, available: true, category: 'Spices & Masala' },
    { id: 'inv-6', name: 'Dhara Kachi Ghani Oil 1L', price: 145, stock: 15, available: true, category: 'Oils & Ghee' },
    { id: 'inv-7', name: 'Fortune Sunlite Sunflower Oil 1L', price: 135, stock: 22, available: true, category: 'Oils & Ghee' },
    { id: 'inv-8', name: 'Local Indrayani Rice 5kg', price: 310, stock: 25, available: true, category: 'Rice & Poha' },
  ]);

  // Handle 30s Shopkeeper Countdown
  useEffect(() => {
    let interval = null;
    if (isShopTimerRunning && shopTimerSeconds > 0) {
      interval = setInterval(() => {
        setShopTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (shopTimerSeconds === 0) {
      setIsShopTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isShopTimerRunning, shopTimerSeconds]);

  // Cart Management functions
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((item) => item.id !== productId);
      }
      return prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const deleteFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  // Place Order Action from Customer App
  const placeOrder = () => {
    const orderId = `ZN-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      shop: selectedShop,
      customerName: 'Arjun Phadke',
      customerPhone: '+91 98221 45678',
      address: 'Flat 204, Shri Sai Apartments, Kalewadi Main Road',
      phase: 'B1-A4',
      items: [...cart],
      totalAmount: getCartTotal(),
      slot: deliverySlot,
      payment: paymentMethod,
      status: 'PLACED', // PLACED -> SHOP_NOTIFIED -> SHOP_ACCEPTED -> PREP_PACKING -> READY -> RIDER_ASSIGNED -> PICKED_UP -> DELIVERED
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      prepTime: null,
      packedItems: [],
      rider: MOCK_RIDER_PROFILE,
    };

    setActiveOrder(newOrder);
    setShopTimerSeconds(30);
    setIsShopTimerRunning(true);

    // Audio cue / haptic simulation
    triggerSound('place_order');

    return orderId;
  };

  // Shopkeeper Actions
  const acceptOrder = (prepTimeMin = 15) => {
    if (!activeOrder) return;
    setIsShopTimerRunning(false);
    
    // Trigger confetti on shop screen
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    triggerSound('success');

    setActiveOrder((prev) => ({
      ...prev,
      status: 'PREP_PACKING',
      prepTime: `${prepTimeMin} mins`,
      acceptedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));
  };

  const togglePackedItem = (itemId) => {
    if (!activeOrder) return;
    setActiveOrder((prev) => {
      const alreadyPacked = prev.packedItems.includes(itemId);
      const newPacked = alreadyPacked
        ? prev.packedItems.filter((id) => id !== itemId)
        : [...prev.packedItems, itemId];

      return { ...prev, packedItems: newPacked };
    });
  };

  const markOrderReady = () => {
    if (!activeOrder) return;
    triggerSound('chime');
    setActiveOrder((prev) => ({
      ...prev,
      status: 'READY'
    }));
  };

  // Delivery Partner Actions
  const acceptDelivery = () => {
    if (!activeOrder) return;
    triggerSound('pickup');
    setActiveOrder((prev) => ({
      ...prev,
      status: 'RIDER_ASSIGNED'
    }));
  };

  const confirmPickup = () => {
    if (!activeOrder) return;
    triggerSound('chime');
    setActiveOrder((prev) => ({
      ...prev,
      status: 'PICKED_UP'
    }));
  };

  const completeDelivery = () => {
    if (!activeOrder) return;
    
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 }
    });

    triggerSound('cash');

    setActiveOrder((prev) => ({
      ...prev,
      status: 'DELIVERED',
      deliveredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));
  };

  // Helper sound player
  const triggerSound = (type) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'place_order') {
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.2); // E5
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } else if (type === 'success' || type === 'cash') {
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.25); // A5
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } else if (type === 'chime') {
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      }
    } catch (e) {
      // Audio fallback silent
    }
  };

  // Reset Demo State
  const resetDemoState = () => {
    setCart(DEMO_PRELOADED_CART);
    setActiveOrder(null);
    setShopTimerSeconds(30);
    setIsShopTimerRunning(false);
    setRiderDoubleOrderAccepted(false);
  };

  return (
    <DemoContext.Provider
      value={{
        currentView,
        setCurrentView,
        cart,
        addToCart,
        removeFromCart,
        deleteFromCart,
        clearCart,
        getCartTotal,
        selectedShop,
        setSelectedShop,
        deliverySlot,
        setDeliverySlot,
        paymentMethod,
        setPaymentMethod,
        activeOrder,
        placeOrder,
        shopOnline,
        setShopOnline,
        riderOnline,
        setRiderOnline,
        shopTimerSeconds,
        isShopTimerRunning,
        acceptOrder,
        togglePackedItem,
        markOrderReady,
        acceptDelivery,
        confirmPickup,
        completeDelivery,
        riderDoubleOrderAccepted,
        setRiderDoubleOrderAccepted,
        inventory,
        setInventory,
        resetDemoState,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => useContext(DemoContext);
