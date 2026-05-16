import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './application/context/AppContext';
import { Home } from './ui/pages/Home';
import { Products } from './ui/pages/Products';
import { Cart } from './ui/pages/Cart';
import { Chat } from './ui/pages/Chat';
import { Dashboard } from './ui/pages/Dashboard';
import './App.css';

function App() {
  return (
    <Router>
      <AppProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </AppProvider>
    </Router>
  );
}

export default App;
