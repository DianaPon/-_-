import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";
import PostsPage from "./PostsPage";
import AddPostPage from "./AddPostPage";
import SinglePostPage from "./SinglePostPage";

function CalculatorApp() {
  const products = useSelector((state) => state.products.products);
  const editingProduct = useSelector((state) => state.products.editingProduct);
  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div>
      <h1>Калькулятор продуктов</h1>
      <ProductForm editingProduct={editingProduct} />
      <ProductTable products={products} />
      <h2 className="total">Итого: {total.toFixed(2)} ₽</h2>
    </div>
  );
}

function PostsApp() {
  return (
    <Routes>
      <Route path="/posts" element={<PostsPage />} />
      <Route path="/add" element={<AddPostPage />} />
      <Route path="/post/:id" element={<SinglePostPage />} />
    </Routes>
  );
}

function MainLayout() {
  const location = useLocation();
  const isPostsSection =
    location.pathname.includes("posts") ||
    location.pathname.includes("add") ||
    location.pathname.includes("post/");

  return (
    <div className="main-container">
      <nav className="main-nav">
        <Link to="/" className={`nav-btn ${!isPostsSection ? "active" : ""}`}>
          Задание 1: Калькулятор
        </Link>
        <Link to="/posts" className={`nav-btn ${isPostsSection ? "active" : ""}`}>
          Задание 2 и 3: Посты
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<CalculatorApp />} />
        <Route path="/*" element={<PostsApp />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

export default App;