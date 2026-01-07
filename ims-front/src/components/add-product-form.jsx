import React, { useState } from "react";

export default function AddProductForm({ onAdd }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !quantity || !price) return;

    onAdd({ name, description, quantity: Number(quantity), price: Number(price) });
    setName("");
    setDescription("");
    setQuantity("")
    setPrice("");
  };

  return (
    <div>
      <form style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </form>
      <button style={styles.button} type="submit"
                onClick={handleSubmit}>
        Add Product
      </button>
    </div>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    borderRadius: "6px",
    border: "none",
    background: "#007bff",
    color: "white",
    cursor: "pointer",
    margin: "6px auto"
  }
};
