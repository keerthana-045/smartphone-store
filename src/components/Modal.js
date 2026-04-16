import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Modal() {
  const { modalOpen, modalProduct, closeModal } =
    useContext(CartContext);

  if (!modalOpen || !modalProduct) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>Item Added To The Cart</h2>

        <img src={modalProduct.image} alt="" style={styles.image} />
        <h3>{modalProduct.title}</h3>
        <p>Price: ₹{modalProduct.price}</p>

        <div style={{ marginTop: "15px" }}>
          <Link to="/">
            <button onClick={closeModal} style={styles.btnBlue}>
              Continue Shopping
            </button>
          </Link>

          <Link to="/cart">
            <button onClick={closeModal} style={styles.btnOrange}>
              Go To Cart
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,   // 🔥 ADD THIS
},
 modal: {
  background: "white",
  padding: "30px",
  borderRadius: "10px",
  textAlign: "center",
  width: "350px",
  zIndex: 10000,  
   boxShadow: "0 5px 20px rgba(0,0,0,0.3)", // 🔥 ADD THIS
},
  image: {
    width: "150px",
    margin: "10px 0",
  },
  btnBlue: {
    marginRight: "10px",
    padding: "8px",
    background: "#0d6efd",
    color: "white",
    border: "none",
  },
  btnOrange: {
    padding: "8px",
    background: "orange",
    border: "none",
  },
};

export default Modal;