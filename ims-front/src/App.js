import { BrowserRouter as Router, Routes, Route } from  "react-router-dom";
import './App.css';
import Home from './components/home';
import Navbar from './components/navbar';
import NotFound from './components/not-found';
import About from './components/about';
import Products from './components/products';
import Login from './components/login';
import Register from "./components/register";
import Users from "./components/users";
import ForgotPassword from "./components/forgot-password";
import ResetPassword from "./components/reset-password";




function App() {
  return (
    <div id="ims" className="App">

      <Router>
        <Navbar />
        <div className="backdrop">

          {/* Defines what component to render when a specific route is visited */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} /> {/* Fallback route for non-existent pages */}
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/users" element={<Users />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Routes>
        </div>
      </Router>
    </div>

  );
}

export default App;
