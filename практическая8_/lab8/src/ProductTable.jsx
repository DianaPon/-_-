function ProductTable({ products, onDelete, onEdit }) {
  if (products.length === 0) return <p>Список пуст...</p>;

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Название</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th>Действия</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id} onDoubleClick={() => onEdit(p)} style={{ cursor: "pointer" }}>
            <td>{p.name}</td>
            <td>{p.price} ₽</td>
            <td>{p.quantity}</td>
            <td>{p.price * p.quantity} ₽</td>
            <td>
              <button onClick={() => onEdit(p)}>Ред.</button>
              <button onClick={() => onDelete(p.id)} className="btn-danger">Удалить</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default ProductTable;