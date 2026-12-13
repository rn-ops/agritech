import { useEffect, useState } from "react";
import api from "../api.js";

const emptyProduct = { sku: "", name: "", category: "", description: "", price: "", stock: "" };

function message(error) {
  return error.response?.data?.error?.message || "The request could not be completed.";
}

export default function ProductsPanel({ isAdmin }) {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [values, setValues] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function refresh() {
    const { data } = await api.get("/products");
    setProducts(data.data.products);
  }

  useEffect(() => {
    refresh().catch((requestError) => setError(message(requestError)));
  }, []);

  async function saveProduct(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const payload = {
      ...values,
      price: Number(values.price),
      stock: Number(values.stock),
    };
    try {
      if (editingId) {
        await api.patch(`/products/${editingId}`, payload);
        setNotice("Product updated.");
      } else {
        await api.post("/products", payload);
        setNotice("Product added to the catalogue.");
      }
      setValues(emptyProduct);
      setEditingId(null);
      await refresh();
    } catch (requestError) {
      setError(message(requestError));
    }
  }

  function editProduct(product) {
    setEditingId(product._id);
    setValues({
      sku: product.sku || "",
      name: product.name,
      category: product.category,
      description: product.description || "",
      price: product.price,
      stock: product.stock,
    });
    setNotice("");
    setError("");
  }

  async function deactivateProduct(product) {
    if (!window.confirm(`Remove ${product.name} from the catalogue?`)) return;
    setError("");
    try {
      await api.delete(`/products/${product._id}`);
      setNotice("Product removed from the catalogue.");
      await refresh();
    } catch (requestError) {
      setError(message(requestError));
    }
  }

  async function placeOrder(product) {
    setError("");
    setNotice("");
    try {
      await api.post("/orders", {
        items: [{ productId: product._id, quantity: Number(quantities[product._id] || 1) }],
      });
      setNotice(`Order placed for ${product.name}.`);
      await refresh();
    } catch (requestError) {
      setError(message(requestError));
    }
  }

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  return (
    <section>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
        <div>
          <p className="eyebrow mb-1">Farm supplies</p>
          <h2 className="h4 mb-0">{isAdmin ? "Manage the catalogue" : "Product catalogue"}</h2>
        </div>
        {!isAdmin && <p className="small text-secondary mb-0">Orders update available stock.</p>}
      </div>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {notice && <div className="alert alert-success" role="status">{notice}</div>}
      {isAdmin && (
        <form className="panel-card p-4 mb-4" onSubmit={saveProduct}>
          <h3 className="h5">{editingId ? "Edit product" : "Add a product"}</h3>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label" htmlFor="productName">Name</label>
              <input className="form-control" id="productName" maxLength="120" name="name" onChange={update} required value={values.name} />
            </div>
            <div className="col-md-2">
              <label className="form-label" htmlFor="productSku">SKU (optional)</label>
              <input className="form-control" id="productSku" maxLength="40" name="sku" onChange={update} value={values.sku} />
            </div>
            <div className="col-md-2">
              <label className="form-label" htmlFor="productCategory">Category</label>
              <input className="form-control" id="productCategory" maxLength="80" name="category" onChange={update} required value={values.category} />
            </div>
            <div className="col-md-2">
              <label className="form-label" htmlFor="productPrice">Price</label>
              <input className="form-control" id="productPrice" min="0" name="price" onChange={update} required step="0.01" type="number" value={values.price} />
            </div>
            <div className="col-md-1">
              <label className="form-label" htmlFor="productStock">Stock</label>
              <input className="form-control" id="productStock" min="0" name="stock" onChange={update} required step="1" type="number" value={values.stock} />
            </div>
            <div className="col-md-2">
              <label className="form-label" htmlFor="productDescription">Description</label>
              <input className="form-control" id="productDescription" maxLength="1000" name="description" onChange={update} value={values.description} />
            </div>
          </div>
          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-success" type="submit">{editingId ? "Save changes" : "Add product"}</button>
            {editingId && (
              <button
                className="btn btn-outline-secondary"
                onClick={() => { setEditingId(null); setValues(emptyProduct); }}
                type="button"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
      {products.length === 0 ? (
        <div className="panel-card p-4 text-secondary">No products in the catalogue yet.</div>
      ) : (
        <div className="row g-3">
          {products.map((product) => (
            <div className="col-md-6 col-xl-4" key={product._id}>
              <article className="panel-card h-100 p-4 d-flex flex-column">
                <div className="d-flex justify-content-between gap-2">
                  <span className="product-category">{product.category}</span>
                  {product.sku && <span className="small text-secondary">{product.sku}</span>}
                </div>
                <h3 className="h5 mt-3">{product.name}</h3>
                <p className="small text-secondary flex-grow-1">{product.description || "Farm supply"}</p>
                <div className="d-flex justify-content-between align-items-end">
                  <div>
                    <div className="h5 mb-0">${product.price.toFixed(2)}</div>
                    <div className="small text-secondary">{product.stock} in stock</div>
                  </div>
                  {isAdmin ? (
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-success" onClick={() => editProduct(product)} type="button">Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deactivateProduct(product)} type="button">Remove</button>
                    </div>
                  ) : (
                    <div className="d-flex align-items-center gap-2">
                      <input
                        aria-label={`Quantity of ${product.name}`}
                        className="form-control form-control-sm quantity-input"
                        max={product.stock}
                        min="1"
                        onChange={(event) => setQuantities((current) => ({ ...current, [product._id]: event.target.value }))}
                        type="number"
                        value={quantities[product._id] || 1}
                      />
                      <button className="btn btn-sm btn-success text-nowrap" disabled={product.stock < 1} onClick={() => placeOrder(product)} type="button">
                        Order
                      </button>
                    </div>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
