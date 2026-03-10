import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

const CheckOut = () => {
  const items = useSelector((state) => state.cart.items);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (orderPlaced) {
      const timer = window.setTimeout(() => {
        navigate("/");
      }, 1500);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [orderPlaced, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(clearCart());
    setOrderPlaced(true);
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <section className="center">
        <p>Your cart is empty. Add some products before checking out.</p>
      </section>
    );
  }

  return (
    <section className="checkout">
      <h1>Checkout</h1>
      {orderPlaced ? (
        <div className="checkout__success">
          <h2>Order placed 🎉</h2>
          <p>Thank you for your purchase! Redirecting you back to home…</p>
        </div>
      ) : (
        <div className="checkout__content">
          <form className="checkout__form" onSubmit={handleSubmit}>
            <h2>Customer details</h2>
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Address
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              City
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              ZIP / Postal Code
              <input
                name="zip"
                value={form.zip}
                onChange={handleChange}
                required
              />
            </label>
            <button className="primary" type="submit">
              Place order
            </button>
          </form>

          <aside className="checkout__summary">
            <h2>Order summary</h2>
            <ul className="checkout__products">
              {items.map((item) => (
                <li key={item.id} className="checkout__product">
                  <span>{item.title}</span>
                  <span>
                    {item.quantity} × ${item.price.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="checkout__total">
              Total: <strong>${total.toFixed(2)}</strong>
            </p>
          </aside>
        </div>
      )}
    </section>
  );
};

export default CheckOut;
