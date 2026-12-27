import React, { createContext, useContext, useEffect, useState } from "react";

const shopContext = createContext(null);

export default function ShopProvider({ children }) {
  const [products, setProduct] = useState([]);
  const [category, setCategory] = useState([]);

  const [cart, SetCart] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  const [favourite, SetFavourite] = useState(() => {
    const stored = localStorage.getItem("favourite");
    return stored ? JSON.parse(stored) : [];
  });

  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem("orders");
    return stored ? JSON.parse(stored) : [];
  });

  const [Loading,setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("favourite", JSON.stringify(favourite));
  }, [favourite]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}db.json`);
        if (!res.ok) throw new Error("Bad request");
        const data = await res.json();
        setProduct(data.products);
        setCategory(data.categories);
        setLoading(false)
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const addToCart = (product) => {
    SetCart((prev) => {
      const exists = prev.find(
        (item) => String(item.id) === String(product.id),
      );
      if (exists) {
        return prev.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    SetCart((prev) => prev.filter((item) => String(item.id) !== String(id)));
  };

  const toggleFavourite = (product) => {
    SetFavourite((prev) => {
      const exists = prev.find(
        (item) => String(item.id) === String(product.id),
      );
      if (exists)
        return prev.filter((item) => String(item.id) !== String(product.id));
      return [...prev, product];
    });
  };

  const isFav = (id) =>
    favourite.some((item) => String(item.id) === String(id));

  const addOrder = (paymentType) => {
    const newOrder = {
      id: Date.now(),
      items: cart,
      total: cart.reduce(
        (sum, item) => sum + (item.discount || item.price) * item.quantity,
        0,
      ),
      paymentType,
      status: paymentType === "online" ? "paid" : "pending",
      date: new Date().toLocaleDateString("fa-IR"),
    };
    setOrders((prev) => [newOrder, ...prev]);
    SetCart([]);
  };

  return (
    <shopContext.Provider
      value={{
        products,
        category,
        cart,
        favourite,
        orders,
        Loading,
        addToCart,
        removeFromCart,
        toggleFavourite,
        isFav,
        addOrder
      }}
    >
      {children}
    </shopContext.Provider>
  );
}

export const useShop = () => useContext(shopContext);
