import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find((p) => p.id === Number(id));

  return (
    <div style={styles.container}>
      {/* LEFT SIDE - IMAGE */}
      <div style={styles.left}>
        <img src={product.image} alt="" style={styles.image} />
      </div>

      {/* RIGHT SIDE - DETAILS */}
      <div style={styles.right}>
        <h1 style={styles.title}>{product.title}</h1>

        <h2>Model: {product.title}</h2>
        <p style={styles.brand}>Made By: BRAND</p>

        <h3 style={styles.price}>Price: ₹{product.price}</h3>

        <h4>Product Description</h4>
        <p style={styles.desc}>{product.description}</p>

        <div style={styles.buttons}>
          <Link to="/">
            <button style={styles.back}>Back To Products</button>
          </Link>

          <button
            style={styles.cart}
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "80vh",
    padding: "40px",
    gap: "40px",
  },

  left: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f5f5",
    borderRadius: "10px",
  },

  right: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },

  image: {
    width: "80%",
    objectFit: "contain",
  },

  title: {
    fontSize: "42px",
    color: "#2f3b52",
    marginBottom: "10px",
  },

  brand: {
    letterSpacing: "3px",
    color: "#777",
    marginBottom: "10px",
  },

  price: {
    color: "#0d6efd",
    marginBottom: "15px",
  },

  desc: {
    lineHeight: "1.6",
    color: "#555",
  },

  buttons: {
    marginTop: "20px",
    display: "flex",
    gap: "15px",
  },

  back: {
    padding: "10px 20px",
    border: "2px solid #0d6efd",
    background: "white",
    color: "#0d6efd",
    cursor: "pointer",
    borderRadius: "5px",
  },

  cart: {
    padding: "10px 20px",
    border: "none",
    background: "orange",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px",
  },
};

export default ProductDetails;