import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import { useAuth } from "./hooks/useAuth";
import { CartProvider } from "./context/CartProvider";
import { Authprovider} from "./context/AuthProvider";

// PrivateRoute untuk proteksi halaman
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  return token ? <>{children}</> : <Navigate to="/login" />;
}

// Header navigasi
function Header() {
  const { token, logout } = useAuth();

  return (
    <div className="w-full flex gap-4 p-4 justify-center border-b mb-8">
      <Link to="/" className="btn-outline">Home</Link>
      {token && <Link to="/products" className="btn-outline">Products</Link>}
      {token && <Link to="/cart" className="btn-outline">Cart</Link>}
      {token ? (
        <button className="btn-destructive" onClick={logout}>Logout</button>
      ) : (
        <Link to="/login" className="btn-outline">Login</Link>
      )}
    </div>
  );
}

export function App() {
  return (
    <Authprovider>
      <CartProvider>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Navigate to="/products" />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/products"
              element={
                <PrivateRoute>
                  <Products />
                </PrivateRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <PrivateRoute>
                  <Cart />
                </PrivateRoute>
              }
            />
            <Route path="*" element={<Navigate to="/products" />} />
          </Routes>
        </Router>
      </CartProvider>
    </Authprovider>
  );
}

export default App;
