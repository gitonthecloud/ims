import { useEffect, useState, memo, useCallback, Suspense } from "react";
import '../App.css';
import AddProductForm from "./add-product-form";
import { useAtomValue } from 'jotai';
import { userAtom } from './user-session';


const API_URL = "http://127.0.0.1:8000/products/";


// WARNING: The memoization MUST BE outside the
// component's render function. Otherwise, it
// does not work.
const areEqual = (prevProps, nextProps) => {
  // NOTE: The sub property name must be correct
  // for this comparison to work properly!
  // return (
  //   prevProps.product.id === nextProps.product.id &&
  //   prevProps.product.name === nextProps.product.name &&
  //   prevProps.product.description === nextProps.product.description &&
  //   prevProps.product.quantity === nextProps.product.quantity &&
  //   prevProps.product.price === nextProps.product.price
  // );
  return prevProps === nextProps;

}
const ProductItem = memo(({ product, onDelete }) => {
  console.log('rendering product', product.id);
  return (
    <tr key={product.id}>
      <td>{product.name}</td>
      <td>{product.quantity}</td>
      <td>{product.price}</td>
      <td><button onClick={() => onDelete(product.id)} style={styles.button}>Delete</button></td>
    </tr>
  );
}, areEqual);
const ProductItem2 = memo(({ product }) => {
  console.log('rendering product', product.id);
  return (
    <p key={product.id} style={styles.item}>
      {product.name} — {product.quantity} unit — ${product.price}
      <button style={styles.button}>Delete</button>
    </p>
  );
});

function Products() {  
  const [items, setItems] = useState([]);
  const [itemChange, setItemChange] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  const user = useAtomValue(userAtom);
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + user.access_token
  };

  const fetchItems = useCallback ( async () => {
    const res = await fetch(API_URL, {
      method: 'GET',
      headers: headers,
      credentials: 'include', // Ensures cookies are sent
      });
    if (!res.ok) {
      // throw new Error(`HTTP error! Status: ${res.status}`);
      console.log('HTTP error while fetching products!');
      
      setError(res.status + ' ' + res.statusText);
      setItems([]);
    } else {

      // Parse JSON data
      const result = await res.json();

      // TODO: This might be incorrect, this might be the cause
      // of all items renders every time
      setItems(result);
    }

  }, []); // No dependencies → function reference stays the same

  const addItem = async ({ name, description, quantity, price}) => {
    await fetch(API_URL, {
      method: 'POST',
      headers: headers,
      credentials: 'include', // Ensures cookies are sent
      body: JSON.stringify({ name, description, quantity, price })
    });
    setItemChange(true);
  };


  // Without useCallback, this function would be recreated on every render
  // of this component, causing ProductItem to re-render unnecessarily.
  const deleteItem = useCallback( async (id) => {
    await fetch(`${API_URL}${id}`, {
      method: 'DELETE',
      headers: headers,
      credentials: 'include', // Ensures cookies are sent
    });
    setItemChange(true);
  }, []); // No dependencies → function reference stays the same

  useEffect(() => {
    if (itemChange) {
      setItemChange(false);
    }

    fetchItems();

  }, [itemChange, fetchItems]);

  return (
    <Suspense fallback={<div>Loading Products...</div>}>
      <div className='' style={{ padding: "20px" }}>
        <h2>Products</h2>
        <AddProductForm onAdd={addItem} />

        <div style={styles.card}>
          <table>
            <thead>
            <tr>
              <th>Name</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
            </thead>
            <tbody>
              {
                !error &&
                items.map(item => <ProductItem key={item.id} product={item} onDelete={deleteItem} />)

              }
            </tbody>
          </table>
          {error && (
            <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
          )}
        </div>
      </div>
    </Suspense>
  );
}

const styles = {
  list: {
    marginTop: "6px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  card: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "10px",
    background: "#fafafa",
  },
  item: {
    display: 'flex',
    margin: '6px 20px',
    textAlign: 'left',
    cursor: "pointer"
  }
};

export default Products;
