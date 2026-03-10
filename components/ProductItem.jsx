import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();
  const cartItem = useSelector((state) =>
    state.cart.items.find((item) => String(item.id) === String(product.id))
  );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleIncrease = () => {
    dispatch(increaseQty(product.id));
  };

  const handleDecrease = () => {
    if (!cartItem) return;

    if (cartItem.quantity <= 1) {
      dispatch(removeFromCart(product.id));
    } else {
      dispatch(decreaseQty(product.id));
    }
  };

  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(product.id));
  };

  return (
    <article className="product-item">
      <Link to={`/product/${product.id}`} className="product-item__image">
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          loading="lazy"
        />
        {cartItem ? (
          <span
            className="product-item__badge"
            aria-label={`${cartItem.quantity} in cart`}
          >
            {cartItem.quantity}
          </span>
        ) : null}
      </Link>
      <div className="product-item__body">
        <h2 className="product-item__title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h2>
        <p className="product-item__price">${product.price.toFixed(2)}</p>
        <p className="product-item__rating">Rating: {product.rating ?? 0}</p>
        <div className="product-item__actions">
          {!cartItem ? (
            <button className="primary" onClick={handleAddToCart}>
              Add to cart
            </button>
          ) : (
            <div className="quantity-control">
              <button
                className="qty-btn"
                onClick={handleDecrease}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="qty-value" aria-live="polite">
                {cartItem.quantity}
              </span>
              <button
                className="qty-btn"
                onClick={handleIncrease}
                aria-label="Increase quantity"
              >
                +
              </button>
              <button
                className="icon-button"
                onClick={handleRemoveFromCart}
                aria-label="Remove from cart"
                title="Remove from cart"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    fill="currentColor"
                    d="M9 3V4H4V6H5V19A2 2 0 0 0 7 21H17A2 2 0 0 0 19 19V6H20V4H15V3H9M7 6H17V19H7V6Z"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    rating: PropTypes.number,
    thumbnail: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

export default ProductItem;
