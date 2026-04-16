import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Cart</h1>

      {cart.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>Cart is Empty</h3>
      ) : (
        <>
          {/* HEADER */}
          <div style={styles.header}>
            <p>PRODUCTS</p>
            <p>NAME OF PRODUCT</p>
            <p>PRICE</p>
            <p>QUANTITY</p>
            <p>REMOVE</p>
            <p>TOTAL</p>
          </div>

          {/* ITEMS */}
          {cart.map((item) => (
            <div style={styles.row} key={item.id}>
              <img src={item.image} alt={item.title} style={styles.image} />

              <p>{item.title}</p>

              <p>₹{item.price}</p>

              <div style={styles.qty}>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <button
                style={styles.remove}
                onClick={() => removeFromCart(item.id)}
              >
                🗑
              </button>

              <p>₹{item.price * item.quantity}</p>
            </div>
          ))}

          {/* TOTAL SECTION */}
          <div style={styles.totalBox}>
            <button style={styles.clear}>CLEAR CART</button>

            <h3>Subtotal : ₹{subtotal}</h3>
            <h3>Tax : ₹{tax.toFixed(2)}</h3>
            <h2>Total : ₹{total.toFixed(2)}</h2>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#f5f6fa",
    minHeight: "100vh",
  },

  title: {
    textAlign: "center",
    fontSize: "40px",
    marginBottom: "30px",
  },

  header: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 1fr",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#555",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 1fr",
    alignItems: "center",
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    margin: "15px 0",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  image: {
    width: "70px",
  },

  qty: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  qtyBtn: {
    padding: "5px 10px",
    fontSize: "16px",
    border: "1px solid #ccc",
    background: "white",
    cursor: "pointer",
  },

  qtyText: {
    fontWeight: "bold",
  },

  remove: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "18px",
  },

  totalBox: {
    marginTop: "40px",
    textAlign: "right",
  },

  clear: {
    border: "1px solid red",
    padding: "10px 15px",
    background: "white",
    color: "red",
    marginBottom: "10px",
    cursor: "pointer",
  },
};

export default Cart;