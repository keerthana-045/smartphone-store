import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";
import { Link } from "react-router-dom";

function Home({ search }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>
        Our <span style={{ color: "#2f3b52" }}>Products</span>
      </h2>

      <div style={styles.grid}>
        {products
          .filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <div
              key={item.id}
              style={styles.card}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <Link
                to={`/product/${item.id}`}
                style={{ textDecoration: "none", color: "black" }}
              >
                <img src={item.image} alt="" style={styles.image} />
                <h3>{item.title}</h3>
                <p>₹{item.price}</p>
              </Link>

              <button
                style={styles.button}
                onClick={() => addToCart(item)}
              >
                🛒
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#dfe4ea",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "30px",
  },
grid: {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)", // 🔥 3 per row
  gap: "30px",
},
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    position: "relative",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "contain",
  },
  button: {
    position: "absolute",
    right: "10px",
    bottom: "10px",
    background: "#0d6efd",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Home;