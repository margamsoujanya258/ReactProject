import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import {
  decreaseQty,
  increaseQty,
  removeFromCart,
} from "../redux/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(increaseQty(item.id));
  };

  const handleDecrease = () => {
    dispatch(decreaseQty(item.id));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <article className="cart-item">
      <img
        className="cart-item__image"
        src={item.thumbnail || item.images?.[0]}
        alt={item.title}
        loading="lazy"
      />
      <div className="cart-item__details">
        <h3>{item.title}</h3>
        <p className="cart-item__price">${item.price.toFixed(2)}</p>
        <div className="cart-item__controls">
          <button
            onClick={handleDecrease}
            disabled={item.quantity <= 1}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="cart-item__quantity">{item.quantity}</span>
          <button onClick={handleIncrease} aria-label="Increase quantity">
            +
          </button>
          <button className="link" onClick={handleRemove}>
            Remove
          </button>
        </div>
      </div>
    </article>
  );
};

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
    thumbnail: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

export default CartItem;
