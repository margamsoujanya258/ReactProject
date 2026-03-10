import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const cartItem = useSelector((state) =>
    state.cart.items.find((item) => String(item.id) === String(id))
  );
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function fetchProduct() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Product not found (${response.status})`);
        }

        const data = await response.json();
        if (isMounted) {
          setProduct(data);
        }
      } catch (err) {
        if (isMounted) {
          if (err.name === "AbortError") return;
          setError(err.message || "Unable to load product.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };

  const handleRemoveFromCart = () => {
    if (product) {
      dispatch(removeFromCart(product.id));
    }
  };

  const handleIncrease = () => {
    if (product) {
      dispatch(increaseQty(product.id));
    }
  };

  const handleDecrease = () => {
    if (!product || !cartItem) return;
    if (cartItem.quantity <= 1) {
      dispatch(removeFromCart(product.id));
    } else {
      dispatch(decreaseQty(product.id));
    }
  };

  if (isLoading) {
    return <div className="center">Loading product…</div>;
  }

  if (error) {
    return (
      <div className="center error">
        <p>Could not load product.</p>
        <p>{error}</p>
        <Link to="/">Back to home</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="center">
        <p>Product not found.</p>
        <Link to="/">Back to home</Link>
      </div>
    );
  }

  return (
    <article className="product-detail">
      <header className="product-detail__header">
        <Link to="/" className="link">
          ← Back to products
        </Link>
        <h1>{product.title}</h1>
      </header>

      <div className="product-detail__content">
        <div className="product-detail__media">
          <img
            src={product.thumbnail ?? product.images?.[0]}
            alt={product.title}
            loading="lazy"
          />
        </div>
        <div className="product-detail__info">
          <p className="product-detail__price">${product.price.toFixed(2)}</p>
          <p className="product-detail__description">{product.description}</p>
          <p className="product-detail__meta">Category: {product.category}</p>
          <p className="product-detail__meta">Rating: {product.rating}</p>
          <div className="product-detail__actions">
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
      </div>
    </article>
  );
};

export default ProductDetails;
