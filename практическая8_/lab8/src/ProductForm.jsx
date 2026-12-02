import { useState, useEffect } from "react";

function ProductForm({ onSave, editingProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(editingProduct.price);
      setQuantity(editingProduct.quantity);
    } else {
      setName(""); setPrice(""); setQuantity("");
    }
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) return setError("Введите название продукта");
    if (price <= 0 || isNaN(price)) return setError("Цена должна быть больше 0");
    if (quantity <= 0 || isNaN(quantity)) return setError("Количество должно быть больше 0");

    onSave({
      id: editingProduct ? editingProduct.id : null,
      name,
      price: parseFloat(price),
      quantity: parseInt(quantity),
    });

    if (!editingProduct) { setName(""); setPrice(""); setQuantity(""); }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input type="text" placeholder="Название" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="number" placeholder="Цена" value={price} onChange={(e) => setPrice(e.target.value)} />
      <input type="number" placeholder="Кол-во" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
      <button type="submit">{editingProduct ? "Сохранить" : "Добавить"}</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
export default ProductForm;