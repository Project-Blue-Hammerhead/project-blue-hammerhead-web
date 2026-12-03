import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home/Home';
import Products from './Products/Products';
import Orders from './Orders/Orders';
import OrderDetail from './Orders/OrderDetail';
import PaymentScreen from './Payment/Payment';
import Fulfillment from './Fulfillment/Fulfillment';
import './App.css';

function App() {
  const openMenu = () => {
    document.querySelector(".sidebar")?.classList.add("open");
  };

  const closeMenu = () => {
    document.querySelector(".sidebar")?.classList.remove("open");
  };

  return (
    <Router>
      <div className="grid-container">

        <header className="header">
          <div className="brand">
            <a href="index.html">Blue Hammerhead</a>
          </div>

          <button className="brand-button" onClick={openMenu}>
            &#9776;
          </button>

          <div className="header-links">
            <Link to="/">Home</Link>
            <Link to="/catalog">Catalog</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/payment">Payment</Link>
            <Link to="/fulfillment">Fulfillment</Link>
          </div>
        </header>

        <aside className="sidebar">
          <h3>Shopping Categories</h3>

          <button
            className="sidebar-close-button"
            onClick={closeMenu}
          >
            x
          </button>

          <ul>
            <li>
              <a href="index.html">Pants</a>
            </li>
            <li>
              <a href="index.html">Shirts</a>
            </li>
          </ul>
        </aside>

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/order/:id" element={<OrderDetail />} />
            <Route path="/payment" element={<PaymentScreen />} />
            <Route path="/fulfillment" element={<Fulfillment />} />
          </Routes>
        </main>

        <footer className="footer">
          &copy; 2022 Blue Hammerhead
        </footer>

      </div>
    </Router>
  );
}

export default App;

// Lab 7 CI workflow test