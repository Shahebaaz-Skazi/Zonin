import { useState, useEffect } from "react";

export default function ZoninCustomerApp() {
  const [screen, setScreen] = useState("home"); // 'home' | 'shop' | 'cart' | 'tracking'
  const [cart, setCart] = useState({
    atta: 0,
    dal: 0,
    masala: 0,
    oil: 0,
    moong: 0,
    salt: 0,
  });
  const [activeSlot, setActiveSlot] = useState("asap");
  const [activeCategory, setActiveCategory] = useState("all");

  // Product catalog data dictionary
  const products = {
    atta: { name: "Aashirvaad Atta", weight: "5 kg", price: 280, icon: "🌾" },
    dal: { name: "Tata Dal", weight: "1 kg", price: 118, icon: "🫘" },
    masala: { name: "MDH Garam Masala", weight: "100 g", price: 82, icon: "🌶" },
    oil: { name: "Dhara Sunflower Oil", weight: "1 L", price: 145, icon: "🫙" },
    moong: { name: "Moong Dal (Loose)", weight: "500 g", price: 48, icon: "🌿" },
    salt: { name: "Tata Salt", weight: "1 kg", price: 22, icon: "🧂" },
  };

  const updateCart = (key, delta) => {
    setCart((prev) => ({
      ...prev,
      [key]: Math.max(0, (prev[key] || 0) + delta),
    }));
  };

  // Calculations
  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = Object.entries(cart).reduce(
    (acc, [key, qty]) => acc + qty * (products[key]?.price || 0),
    0
  );
  const gst = Math.round(subtotal * 0.018);
  const grandTotal = subtotal + gst;

  const keyframes = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.12); opacity: 0.7; }
    }

    @keyframes slideUp {
      from { transform: translateY(24px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    @keyframes checkDraw {
      from { stroke-dashoffset: 100; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes scoot {
      0% { left: 5%; }
      100% { left: 80%; }
    }

    @keyframes timerBar {
      from { width: 100%; }
      to { width: 0%; }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
  `;

  return (
    <div
      style={{
        backgroundColor: "#0D0D1A",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', -apple-system, sans-serif",
        margin: 0,
        padding: "20px 0",
        boxSizing: "border-box",
      }}
    >
      <style>{keyframes}</style>

      {/* PHONE FRAME DIV */}
      <div
        style={{
          width: "390px",
          height: "844px",
          backgroundColor: "#F7F8FC",
          borderRadius: "48px",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
          border: "2px solid #2a2a3e",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* SCREEN 1: HOME */}
        {screen === "home" && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              animation: "fadeIn 0.4s ease",
            }}
          >
            {/* TOP BAR */}
            <div
              style={{
                backgroundColor: "#1A1A2E",
                padding: "14px 18px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <div>
                <div
                  style={{
                    color: "#FFFFFF",
                    fontSize: "20px",
                    fontWeight: 900,
                    letterSpacing: "1px",
                  }}
                >
                  ZONIN
                </div>
                <div
                  style={{
                    color: "#FDCB6E",
                    fontSize: "12px",
                    fontWeight: 600,
                    marginTop: "2px",
                  }}
                >
                  📍 Kalewadi, PCMC
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  style={{
                    width: "36px",
                    height: "36px",
                    backgroundColor: "rgba(255,255,255,0.12)",
                    borderRadius: "50%",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    fontSize: "16px",
                  }}
                >
                  🔔
                </button>
                <button
                  style={{
                    width: "36px",
                    height: "36px",
                    backgroundColor: "rgba(255,255,255,0.12)",
                    borderRadius: "50%",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    fontSize: "16px",
                  }}
                >
                  👤
                </button>
              </div>
            </div>

            {/* MAIN SCROLL CONTENT */}
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
              {/* SEARCH BAR */}
              <div
                style={{
                  padding: "10px 16px",
                  backgroundColor: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#F0F0F5",
                    borderRadius: "50px",
                    padding: "11px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span style={{ fontSize: "16px", color: "#aaa" }}>🔍</span>
                  <span style={{ color: "#aaa", fontSize: "14px" }}>
                    Search groceries, brands, items...
                  </span>
                </div>
              </div>

              {/* PROMO BANNER */}
              <div
                style={{
                  margin: "12px 16px 0",
                  borderRadius: "18px",
                  background:
                    "linear-gradient(135deg, #E94560 0%, #1A1A2E 100%)",
                  padding: "18px 20px",
                  color: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: "17px", fontWeight: 800 }}>
                  🎉 First Order: FREE Delivery
                </div>
                <div
                  style={{ fontSize: "13px", opacity: 0.85, marginTop: "4px" }}
                >
                  Order before 7 PM · Get by evening
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    backgroundColor: "rgba(255,255,255,0.2)",
                    borderRadius: "50px",
                    padding: "3px 10px",
                    marginTop: "8px",
                    display: "inline-block",
                  }}
                >
                  New User Offer
                </div>
              </div>

              {/* CATEGORIES */}
              <div
                style={{
                  padding: "14px 16px 8px",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 800,
                    color: "#1A1A2E",
                  }}
                >
                  Categories
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  padding: "0 16px 12px",
                  overflowX: "auto",
                }}
              >
                {[
                  { icon: "🌾", bg: "#FFF0F3", label: "Atta", key: "atta" },
                  { icon: "🫙", bg: "#FFF8E6", label: "Oils", key: "oils" },
                  { icon: "🌶", bg: "#FFF0EC", label: "Spices", key: "spices" },
                  { icon: "🫘", bg: "#E9F7EE", label: "Dals", key: "dals" },
                  { icon: "🍚", bg: "#EEF2FF", label: "Rice", key: "rice" },
                  { icon: "🍬", bg: "#FDF5E0", label: "Snacks", key: "snacks" },
                ].map((cat, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setActiveCategory(cat.key);
                      setScreen("shop");
                    }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "5px",
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "16px",
                        backgroundColor: cat.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "26px",
                      }}
                    >
                      {cat.icon}
                    </div>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "#555",
                      }}
                    >
                      {cat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* NEARBY SHOPS */}
              <div
                style={{
                  padding: "4px 16px 10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 800,
                    color: "#1A1A2E",
                  }}
                >
                  Nearby Shops
                </span>
                <span
                  onClick={() => setScreen("shop")}
                  style={{
                    fontSize: "13px",
                    color: "#E94560",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  See All →
                </span>
              </div>

              {/* SHOP CARD 1 */}
              <div
                onClick={() => setScreen("shop")}
                style={{
                  margin: "0 16px 10px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "18px",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "0 2px 14px rgba(0,0,0,0.07)",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    backgroundColor: "#1A1A2E",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    flexShrink: 0,
                  }}
                >
                  🏪
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: "15px",
                      color: "#1A1A2E",
                    }}
                  >
                    Ganesh Kirana Stores
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#888",
                      marginTop: "3px",
                    }}
                  >
                    Kalewadi · 0.3 km
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginTop: "6px",
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: "#E6F9F4",
                        color: "#00B894",
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: "50px",
                      }}
                    >
                      ● OPEN
                    </span>
                    <span
                      style={{
                        color: "#FDCB6E",
                        fontSize: "12px",
                        fontWeight: 600,
                        marginLeft: "8px",
                      }}
                    >
                      ⭐ 4.4
                    </span>
                  </div>
                </div>
                <button
                  style={{
                    backgroundColor: "#E94560",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "50px",
                    padding: "8px 16px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Order →
                </button>
              </div>

              {/* SHOP CARD 2 */}
              <div
                onClick={() => setScreen("shop")}
                style={{
                  margin: "0 16px 10px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "18px",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "0 2px 14px rgba(0,0,0,0.07)",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    backgroundColor: "#16213E",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    flexShrink: 0,
                  }}
                >
                  🛒
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: "15px",
                      color: "#1A1A2E",
                    }}
                  >
                    Shree Provision Store
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#888",
                      marginTop: "3px",
                    }}
                  >
                    Pimple Saudagar · 0.8 km
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginTop: "6px",
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: "#E6F9F4",
                        color: "#00B894",
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: "50px",
                      }}
                    >
                      ● OPEN
                    </span>
                    <span
                      style={{
                        color: "#FDCB6E",
                        fontSize: "12px",
                        fontWeight: 600,
                        marginLeft: "8px",
                      }}
                    >
                      ⭐ 4.1
                    </span>
                  </div>
                </div>
                <button
                  style={{
                    backgroundColor: "#E94560",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "50px",
                    padding: "8px 16px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Order →
                </button>
              </div>

              {/* SHOP CARD 3 (CLOSED) */}
              <div
                style={{
                  margin: "0 16px 16px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "18px",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "0 2px 14px rgba(0,0,0,0.07)",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    backgroundColor: "#2D2D4E",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    flexShrink: 0,
                  }}
                >
                  🧺
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: "15px",
                      color: "#1A1A2E",
                    }}
                  >
                    Mahalaxmi General
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#888",
                      marginTop: "3px",
                    }}
                  >
                    Thergaon · 1.2 km
                  </div>
                  <div style={{ marginTop: "6px" }}>
                    <span
                      style={{
                        backgroundColor: "#F5F5F5",
                        color: "#aaa",
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: "50px",
                      }}
                    >
                      ● CLOSED
                    </span>
                  </div>
                </div>
                <button
                  disabled
                  style={{
                    backgroundColor: "#ddd",
                    color: "#aaa",
                    border: "none",
                    borderRadius: "50px",
                    padding: "8px 16px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "default",
                  }}
                >
                  Closed
                </button>
              </div>
            </div>

            {/* BOTTOM NAV */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderTop: "1px solid #eee",
                padding: "8px 0 12px",
                display: "flex",
                flexShrink: 0,
                marginTop: "auto",
              }}
            >
              {[
                { icon: "🏠", label: "Home", active: true },
                { icon: "🔍", label: "Search", active: false },
                { icon: "📦", label: "Orders", active: false },
                {
                  icon: "🛒",
                  label: "Cart",
                  active: false,
                  action: () => setScreen("cart"),
                },
                { icon: "👤", label: "Profile", active: false },
              ].map((nav, idx) => (
                <button
                  key={idx}
                  onClick={nav.action}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "3px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: "transparent",
                    padding: "4px 0",
                  }}
                >
                  <span style={{ fontSize: "22px" }}>{nav.icon}</span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      color: nav.active ? "#E94560" : "#aaa",
                    }}
                  >
                    {nav.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SCREEN 2: SHOP */}
        {screen === "shop" && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              animation: "fadeIn 0.4s ease",
            }}
          >
            {/* TOP BAR */}
            <div
              style={{
                backgroundColor: "#1A1A2E",
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexShrink: 0,
              }}
            >
              <button
                onClick={() => setScreen("home")}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.15)",
                  border: "none",
                  cursor: "pointer",
                  color: "#FFFFFF",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ←
              </button>
              <div>
                <div
                  style={{
                    color: "#FFFFFF",
                    fontSize: "16px",
                    fontWeight: 800,
                  }}
                >
                  Ganesh Kirana Stores
                </div>
                <div
                  style={{
                    color: "#FDCB6E",
                    fontSize: "12px",
                    fontWeight: 600,
                    marginTop: "2px",
                  }}
                >
                  ⭐ 4.4 · 0.3 km · Open now
                </div>
              </div>
            </div>

            {/* CATEGORY PILLS */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                padding: "10px 16px",
                overflowX: "auto",
                backgroundColor: "#FFFFFF",
                flexShrink: 0,
              }}
            >
              {["All", "Atta", "Oils", "Spices", "Dals", "Rice", "Snacks"].map(
                (pill) => {
                  const isActive = activeCategory === pill.toLowerCase();
                  return (
                    <button
                      key={pill}
                      onClick={() => setActiveCategory(pill.toLowerCase())}
                      style={{
                        border: "none",
                        borderRadius: "50px",
                        padding: "8px 16px",
                        fontSize: "13px",
                        fontWeight: 700,
                        cursor: "pointer",
                        backgroundColor: isActive ? "#1A1A2E" : "#F0F0F5",
                        color: isActive ? "#FFFFFF" : "#666",
                        flexShrink: 0,
                      }}
                    >
                      {pill}
                    </button>
                  );
                }
              )}
            </div>

            {/* PRODUCT GRID */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "12px 16px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              {Object.entries(products).map(([key, prod]) => {
                const qty = cart[key] || 0;
                return (
                  <div
                    key={key}
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "16px",
                      padding: "14px",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "32px", marginBottom: "2px" }}>
                        {prod.icon}
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#1A1A2E",
                          lineHeight: 1.3,
                        }}
                      >
                        {prod.name}
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "#888",
                          marginTop: "2px",
                        }}
                      >
                        {prod.weight}
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "16px",
                          fontWeight: 900,
                          color: "#1A1A2E",
                        }}
                      >
                        ₹{prod.price}
                      </span>

                      {qty === 0 ? (
                        <button
                          onClick={() => updateCart(key, 1)}
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "50%",
                            backgroundColor: "#E94560",
                            border: "none",
                            cursor: "pointer",
                            color: "#FFFFFF",
                            fontSize: "22px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          +
                        </button>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            backgroundColor: "#F0F0F5",
                            borderRadius: "50px",
                            padding: "4px 8px",
                          }}
                        >
                          <button
                            onClick={() => updateCart(key, -1)}
                            style={{
                              width: "28px",
                              height: "28px",
                              backgroundColor: "#E94560",
                              color: "#FFFFFF",
                              border: "none",
                              borderRadius: "50%",
                              cursor: "pointer",
                              fontSize: "16px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            -
                          </button>
                          <span
                            style={{
                              fontSize: "15px",
                              fontWeight: 800,
                              color: "#1A1A2E",
                              minWidth: "18px",
                              textAlign: "center",
                            }}
                          >
                            {qty}
                          </span>
                          <button
                            onClick={() => updateCart(key, 1)}
                            style={{
                              width: "28px",
                              height: "28px",
                              backgroundColor: "#E94560",
                              color: "#FFFFFF",
                              border: "none",
                              borderRadius: "50%",
                              cursor: "pointer",
                              fontSize: "16px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CART BAR (Sticky bottom) */}
            {totalCartCount > 0 && (
              <div
                onClick={() => setScreen("cart")}
                style={{
                  position: "sticky",
                  bottom: 0,
                  backgroundColor: "#1A1A2E",
                  padding: "14px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                  boxShadow: "0 -4px 20px rgba(0,0,0,0.15)",
                }}
              >
                <div
                  style={{
                    color: "#FFFFFF",
                    fontSize: "15px",
                    fontWeight: 700,
                  }}
                >
                  {totalCartCount} {totalCartCount === 1 ? "item" : "items"} · ₹
                  {subtotal}
                </div>
                <div
                  style={{
                    backgroundColor: "#E94560",
                    color: "#FFFFFF",
                    borderRadius: "50px",
                    padding: "9px 18px",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  Go to Cart →
                </div>
              </div>
            )}
          </div>
        )}

        {/* SCREEN 3: CART */}
        {screen === "cart" && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              animation: "fadeIn 0.4s ease",
            }}
          >
            {/* TOP BAR */}
            <div
              style={{
                backgroundColor: "#1A1A2E",
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexShrink: 0,
              }}
            >
              <button
                onClick={() => setScreen("shop")}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.15)",
                  border: "none",
                  cursor: "pointer",
                  color: "#FFFFFF",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ←
              </button>
              <div>
                <div
                  style={{
                    color: "#FFFFFF",
                    fontSize: "17px",
                    fontWeight: 800,
                  }}
                >
                  Your Cart
                </div>
                <div
                  style={{
                    color: "#FDCB6E",
                    fontSize: "12px",
                    fontWeight: 600,
                    marginTop: "2px",
                  }}
                >
                  Ganesh Kirana Stores
                </div>
              </div>
            </div>

            {/* MAIN SCROLL AREA */}
            <div style={{ flex: 1, overflowY: "auto" }}>
              {/* CART ITEMS LIST */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  margin: "14px 16px 0",
                  borderRadius: "18px",
                  overflow: "hidden",
                }}
              >
                {totalCartCount === 0 ? (
                  <div
                    style={{
                      padding: "32px 16px",
                      textAlign: "center",
                      color: "#888",
                      fontSize: "14px",
                    }}
                  >
                    Cart is empty — go add items!
                  </div>
                ) : (
                  Object.entries(cart).map(([key, qty]) => {
                    if (qty === 0) return null;
                    const prod = products[key];
                    return (
                      <div
                        key={key}
                        style={{
                          padding: "14px 16px",
                          borderBottom: "1px solid #F5F5F5",
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "28px",
                            width: "40px",
                            textAlign: "center",
                          }}
                        >
                          {prod.icon}
                        </span>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontSize: "14px",
                              fontWeight: 700,
                              color: "#1A1A2E",
                            }}
                          >
                            {prod.name}
                          </div>
                          <div
                            style={{
                              fontSize: "12px",
                              color: "#888",
                              marginTop: "2px",
                            }}
                          >
                            {prod.weight} · Qty: {qty}
                          </div>
                        </div>
                        <div
                          style={{
                            fontSize: "15px",
                            fontWeight: 900,
                            color: "#1A1A2E",
                          }}
                        >
                          ₹{prod.price * qty}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* ORDER SUMMARY CARD */}
              {totalCartCount > 0 && (
                <>
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      margin: "12px 16px",
                      borderRadius: "18px",
                      padding: "16px 18px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 800,
                        color: "#1A1A2E",
                        marginBottom: "12px",
                      }}
                    >
                      Order Summary
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "5px 0",
                        fontSize: "14px",
                        color: "#555",
                      }}
                    >
                      <span>Items ({totalCartCount})</span>
                      <span>₹{subtotal}</span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "5px 0",
                        fontSize: "14px",
                      }}
                    >
                      <span style={{ color: "#555" }}>Delivery fee</span>
                      <span style={{ color: "#00B894", fontWeight: 700 }}>
                        FREE 🎉
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "5px 0",
                        fontSize: "14px",
                        color: "#555",
                      }}
                    >
                      <span>GST (1.8%)</span>
                      <span>₹{gst}</span>
                    </div>

                    <div
                      style={{
                        borderTop: "1px solid #eee",
                        margin: "8px 0",
                      }}
                    />

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "5px 0",
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 900,
                          fontSize: "16px",
                          color: "#1A1A2E",
                        }}
                      >
                        Total
                      </span>
                      <span
                        style={{
                          fontWeight: 900,
                          fontSize: "16px",
                          color: "#E94560",
                        }}
                      >
                        ₹{grandTotal}
                      </span>
                    </div>
                  </div>

                  {/* DELIVERY TIME SECTION */}
                  <div style={{ padding: "0 16px", marginTop: "4px" }}>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 800,
                        color: "#1A1A2E",
                        marginBottom: "12px",
                      }}
                    >
                      When to deliver?
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "10px",
                      }}
                    >
                      {[
                        { id: "asap", name: "ASAP", desc: "Within 60 min" },
                        {
                          id: "afternoon",
                          name: "Afternoon",
                          desc: "2:00 – 4:00 PM",
                        },
                        {
                          id: "evening",
                          name: "Evening",
                          desc: "6:00 – 8:00 PM",
                        },
                        { id: "night", name: "Night", desc: "8:00 – 10:00 PM" },
                      ].map((slot) => {
                        const isSelected = activeSlot === slot.id;
                        return (
                          <div
                            key={slot.id}
                            onClick={() => setActiveSlot(slot.id)}
                            style={{
                              backgroundColor: "#FFFFFF",
                              border: "2px solid",
                              borderColor: isSelected ? "#E94560" : "#eee",
                              borderRadius: "14px",
                              padding: "12px 14px",
                              cursor: "pointer",
                            }}
                          >
                            <div
                              style={{
                                fontSize: "14px",
                                fontWeight: 800,
                                color: isSelected ? "#E94560" : "#1A1A2E",
                              }}
                            >
                              {slot.name}
                            </div>
                            <div
                              style={{
                                fontSize: "12px",
                                color: "#888",
                                marginTop: "3px",
                              }}
                            >
                              {slot.desc}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* PLACE ORDER BUTTON */}
                  <button
                    onClick={() => setScreen("tracking")}
                    style={{
                      margin: "18px 16px 20px",
                      backgroundColor: "#E94560",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "50px",
                      padding: "16px",
                      width: "calc(100% - 32px)",
                      fontSize: "16px",
                      fontWeight: 800,
                      cursor: "pointer",
                      letterSpacing: "0.5px",
                    }}
                  >
                    PLACE ORDER ✓
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* SCREEN 4: ORDER TRACKING */}
        {screen === "tracking" && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              animation: "fadeIn 0.4s ease",
            }}
          >
            {/* TOP BAR */}
            <div
              style={{
                backgroundColor: "#1A1A2E",
                padding: "14px 18px",
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  color: "#FFFFFF",
                  fontSize: "17px",
                  fontWeight: 800,
                }}
              >
                Order Tracking
              </div>
            </div>

            {/* MAIN SCROLL AREA */}
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
              {/* SUCCESS HEADER */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  margin: "14px 16px 0",
                  borderRadius: "20px",
                  padding: "24px 20px",
                  textAlign: "center",
                  animation: "fadeIn 0.6s ease",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    backgroundColor: "#00B894",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 14px",
                    fontSize: "32px",
                    color: "#FFFFFF",
                    fontWeight: 900,
                  }}
                >
                  ✓
                </div>
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: 900,
                    color: "#1A1A2E",
                  }}
                >
                  Order Placed!
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#888",
                    marginTop: "5px",
                  }}
                >
                  Order #ZN-2847
                </div>

                <div
                  style={{
                    backgroundColor: "#FFF8E1",
                    border: "1px solid #FDCB6E",
                    borderRadius: "50px",
                    padding: "7px 16px",
                    display: "inline-block",
                    marginTop: "12px",
                    color: "#B7860B",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  🕐 Estimated Delivery: 6:00 – 8:00 PM
                </div>
              </div>

              {/* MAP AREA */}
              <div
                style={{
                  margin: "12px 16px",
                  borderRadius: "18px",
                  backgroundColor: "#DDE8F0",
                  height: "130px",
                  position: "relative",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: 0,
                    right: 0,
                    height: "1px",
                    backgroundColor: "#C8D8E4",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 0,
                    bottom: 0,
                    width: "1px",
                    backgroundColor: "#C8D8E4",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    bottom: "38%",
                    left: 0,
                    right: 0,
                    height: "3px",
                    backgroundColor: "#B0C4CE",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    bottom: "calc(38% + 4px)",
                    fontSize: "22px",
                    animation: "scoot 3s linear infinite",
                  }}
                >
                  🛵
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: "10px",
                    left: "10px",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "8px",
                    padding: "5px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#1A1A2E",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  📍 Ganesh Kirana → Your Home
                </div>
              </div>

              {/* ORDER TIMELINE */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  margin: "0 16px 12px",
                  borderRadius: "20px",
                  padding: "18px 16px",
                }}
              >
                {[
                  {
                    step: 1,
                    status: "done",
                    circleIcon: "✓",
                    title: "Order Sent to Shops",
                    sub: "3 nearby kiranas notified",
                    time: "Just now",
                  },
                  {
                    step: 2,
                    status: "active",
                    circleIcon: "🏪",
                    title: "Shop Accepted",
                    sub: "Ganesh Kirana Stores · Packing now",
                    time: "Active",
                  },
                  {
                    step: 3,
                    status: "pending",
                    circleIcon: "📦",
                    title: "Order Packed",
                    sub: "All items verified",
                  },
                  {
                    step: 4,
                    status: "pending",
                    circleIcon: "🛵",
                    title: "Out for Delivery",
                    sub: "Rider picks up your order",
                  },
                  {
                    step: 5,
                    status: "pending",
                    circleIcon: "🏠",
                    title: "Delivered",
                    sub: "Enjoy your groceries!",
                  },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      gap: "14px",
                      marginBottom: idx < 4 ? "16px" : 0,
                    }}
                  >
                    {/* LEFT COLUMN */}
                    <div
                      style={{
                        width: "32px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor:
                            s.status === "done"
                              ? "#00B894"
                              : s.status === "active"
                              ? "#E94560"
                              : "#F0F0F5",
                          color:
                            s.status === "pending" ? "#aaa" : "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "13px",
                          fontWeight: 800,
                          flexShrink: 0,
                          animation:
                            s.status === "active"
                              ? "pulse 1.5s infinite"
                              : "none",
                        }}
                      >
                        {s.circleIcon}
                      </div>

                      {idx < 4 && (
                        <div
                          style={{
                            width: "2px",
                            flex: 1,
                            marginTop: "4px",
                            minHeight: "20px",
                            backgroundColor:
                              s.status === "done" ? "#00B894" : "#eee",
                          }}
                        />
                      )}
                    </div>

                    {/* RIGHT COLUMN */}
                    <div style={{ flex: 1, paddingTop: "4px" }}>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 800,
                          color: s.status === "pending" ? "#aaa" : "#1A1A2E",
                        }}
                      >
                        {s.title}
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "#888",
                          marginTop: "3px",
                        }}
                      >
                        {s.sub}
                      </div>
                      {s.time && (
                        <div
                          style={{
                            fontSize: "12px",
                            fontWeight: 600,
                            marginTop: "3px",
                            color:
                              s.status === "done"
                                ? "#00B894"
                                : s.status === "active"
                                ? "#E94560"
                                : "#888",
                          }}
                        >
                          {s.time}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BOTTOM BUTTONS */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                padding: "14px 16px 20px",
                flexShrink: 0,
                backgroundColor: "#F7F8FC",
              }}
            >
              <button
                style={{
                  flex: 1,
                  backgroundColor: "#FFFFFF",
                  border: "2px solid #E94560",
                  color: "#E94560",
                  borderRadius: "50px",
                  padding: "13px",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                📞 Call Support
              </button>

              <button
                onClick={() => setScreen("home")}
                style={{
                  flex: 1,
                  backgroundColor: "#E94560",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "50px",
                  padding: "13px",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Back to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
