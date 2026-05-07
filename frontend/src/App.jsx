import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateService from './pages/CreateService';
import Profile from './pages/Profile';
import Wallet from './pages/Wallet';

const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 relative overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-fuchsia-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-[20%] right-[-5%] w-[30rem] h-[30rem] bg-violet-400/20 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute bottom-[-10%] left-[20%] w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
        </div>

        <Navbar />
        
        <main className="container mx-auto px-4 py-12 relative z-10">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/" 
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/create" 
              element={
                <PrivateRoute>
                  <CreateService />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/wallet" 
              element={
                <PrivateRoute>
                  <Wallet />
                </PrivateRoute>
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
