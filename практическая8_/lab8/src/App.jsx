import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";
import PostsPage from "./PostsPage";
import AddPostPage from "./AddPostPage";
import SinglePostPage from "./SinglePostPage";

function CalculatorApp() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const saveProduct = (product) => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === product.id ? product : p)));
      setEditingProduct(null);
    } else {
      setProducts([...products, { ...product, id: Date.now() }]);
    }
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const editProduct = (product) => {
    setEditingProduct(product);
  };

  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div>
      <h1>Калькулятор продуктов</h1>
      <ProductForm onSave={saveProduct} editingProduct={editingProduct} />
      <ProductTable products={products} onDelete={deleteProduct} onEdit={editProduct} />
      <h2 className="total">Итого: {total.toFixed(2)} ₽</h2>
    </div>
  );
}


function PostsApp() {
  const [posts, setPosts] = useState([]);

  const addPost = (title, text) => {
    const newPost = {
      id: Date.now(),
      title: title,
      text: text,
      date: new Date().toLocaleString(),
    };
    setPosts([newPost, ...posts]);
  };

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <Routes>
      <Route path="/posts" element={<PostsPage posts={posts} onDelete={deletePost} />} />
      <Route path="/add" element={<AddPostPage onAdd={addPost} />} />
      <Route path="/post/:id" element={<SinglePostPage posts={posts} />} />
    </Routes>
  );
}

function MainLayout() {
  const location = useLocation();
  

  const isPostsSection = location.pathname.includes("posts") || 
                         location.pathname.includes("add") || 
                         location.pathname.includes("post/");

  return (
    <div className="main-container">
  
      <nav className="main-nav">
        <Link to="/" className={`nav-btn ${!isPostsSection ? 'active' : ''}`}>
          Задание 1: Калькулятор
        </Link>
        <Link to="/posts" className={`nav-btn ${isPostsSection ? 'active' : ''}`}>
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