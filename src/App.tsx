import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import { Button } from './components/ui/button';
import { Authprovider } from './context/AuthProvider';
import { useAuth } from './hooks/useAuth';
import Login from './pages/Login';
import PrivateRoute from './lib/PrivateRouter';
import ThemeToggle from './components/ThemeToggle';

function Header() {
  const { token, logout } = useAuth();

  return (
    <div className="w-full flex gap-4 p-4 justify-center border-b mb-8">

      <Button asChild variant="outline">
        <Link to="/">Home</Link>
      </Button>

      <Button asChild variant="outline">
        <Link to="/about">About</Link>
      </Button>

      {token && (
        <Button asChild variant="outline">
          <Link to="/products">Products</Link>
        </Button>
      )}

      {token ? (
        <Button variant="destructive" onClick={logout}>
          Logout
        </Button>
      ) : (
        <Button asChild variant="outline">
          <Link to="/login">Login</Link>
        </Button>
      )}

      {/* 🔥 Theme Toggle BIAR TAMPIL */}
      <ThemeToggle />

    </div>
  );
}

function App() {
  return (
    <Authprovider>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />

          <Route
            path="/products"
            element={
              <PrivateRoute>
                <Products />
              </PrivateRoute>
            }
          />
        </Routes>

      </BrowserRouter>
    </Authprovider>
  );
}

export default App;
