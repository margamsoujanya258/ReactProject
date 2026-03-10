import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import CartItem from "./CartItem";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const navigate = useNavigate();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <section className="cart">
      <header className="cart__header">
        <h1>Your Cart</h1>
        {items.length === 0 ? (
          <p>
            Your cart is empty. <Link to="/">Start shopping</Link>.
          </p>
        ) : (
          <p>{items.length} item(s) in your cart.</p>
        )}
      </header>

      {items.length > 0 && (
        <div className="cart__body">
          <div className="cart__items">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <aside className="cart__summary">
            <h2>Order summary</h2>
            <p className="cart__total">
              Total: <strong>${total.toFixed(2)}</strong>
            </p>
            <button className="primary" onClick={handleCheckout}>
              Continue to checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;
