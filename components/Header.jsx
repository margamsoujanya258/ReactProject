import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import { setSearchTerm } from "../redux/searchSlice";

const Header = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const cartQuantity = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const searchTerm = useSelector((state) => state.search.term);

  const handleSearchChange = (event) => {
    dispatch(setSearchTerm(event.target.value));
  };

  return (
    <header className="header">
      <div className="header__brand">
        <Link to="/" className="header__logo">
          ShoppyGlobe
        </Link>
      </div>
      <nav className="header__nav">
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          Home
        </Link>
        <Link
          to="/cart"
          className={location.pathname === "/cart" ? "active" : ""}
        >
          Cart
          {cartQuantity > 0 ? (
            <span className="header__badge" aria-label={`${cartQuantity} items in cart`}>
              {cartQuantity}
            </span>
          ) : null}
        </Link>
        <Link
          to="/checkout"
          className={location.pathname === "/checkout" ? "active" : ""}
        >
          Checkout
        </Link>
      </nav>
      <div className="header__search">
        <input
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search products..."
          aria-label="Search products"
        />
      </div>
    </header>
  );
};

Header.propTypes = {
  // Header does not accept props currently
};

export default Header;
