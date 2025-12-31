import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = '₹';
  const delivery_fee = 40;
  const backendURL = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [cartItems, setCartItems] = useState({});

  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error('Please Select Product Size');
      return;
    }

    let cartData = structuredClone(cartItems);

    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }

    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;
    setCartItems(cartData);

    if (token) {
      await axios.post(
        backendURL + "/api/cart/add",
        { itemId, size },
        { headers: { token } }
      );
    }
  };

  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);

    if (token) {
      await axios.post(
        backendURL + "/api/cart/update",
        { itemId, size, quantity },
        { headers: { token } }
      );
    }
  };

  const getCartCount = () => {
    let total = 0;
    for (const i in cartItems) {
      for (const s in cartItems[i]) {
        total += cartItems[i][s];
      }
    }
    return total;
  };

  const getCartAmount = () => {
    let total = 0;
    for (const i in cartItems) {
      const product = products.find(p => p._id === i);
      if (product) {
        for (const s in cartItems[i]) {
          total += product.price * cartItems[i][s];
        }
      }
    }
    return total;
  };

  const getProductsData = async () => {
    const res = await axios.get(backendURL + "/api/product/list");
    if (res.data.success) setProducts(res.data.products);
  };

  const getUserCart = async (token) => {
    const res = await axios.post(
      backendURL + "/api/cart/get",
      {},
      { headers: { token } }
    );
    if (res.data.success) {
      setCartItems(res.data.cartData || {});
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  useEffect(() => {
    if (token) {
      getUserCart(token);
    }
  }, [token]);

  const value = {
    products, currency, delivery_fee,
    search, setSearch, showSearch, setShowSearch,
    cartItems, setCartItems, addToCart,
    getCartCount, updateQuantity, getCartAmount,
    navigate, backendURL, token, setToken
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
