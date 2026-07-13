import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Header.css";

export const Header = () => {
  const cart = useSelector((state) => state.cart);

  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
      <div className="container">

        <Link className="navbar-brand fw-bold text-warning" to="/">
          <i className="bi bi-shop me-2"></i>
          AK-ShopKart
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>

            <li className="nav-item ms-3">
              <Link className="btn btn-warning" to="/cart">
                <i className="bi bi-cart3 me-2"></i>
                Cart ({totalItems})
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};