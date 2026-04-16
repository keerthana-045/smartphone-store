import { Link } from "react-router-dom";

function Navbar({ search, setSearch }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <span style={styles.logo}>📞</span>
        <h2>Products</h2>
      </div>

      <input
        type="text"
        placeholder="Search for products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <Link to="/cart" style={styles.cart}>
        🛒 My Cart
      </Link>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#2f3b52",
    color: "white",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logo: {
    fontSize: "24px",
  },
  search: {
    padding: "8px",
    width: "300px",
    borderRadius: "5px",
    border: "none",
  },
  cart: {
    color: "#0dcaf0",
    textDecoration: "none",
    border: "1px solid #0dcaf0",
    padding: "8px 12px",
    borderRadius: "5px",
  },
};

export default Navbar;