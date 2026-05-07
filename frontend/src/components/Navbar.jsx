import { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Hourglass, User, LogOut, Wallet, PlusCircle, Home } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-nav">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-primary p-2 rounded-xl text-white transform group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-violet-500/30">
              <Hourglass className="w-6 h-6" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-gradient">
              TimeBank
            </span>
          </Link>
          
          <div className="flex items-center space-x-2 md:space-x-4">
            {user ? (
              <>
                <Link to="/" className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${isActive('/') ? 'bg-violet-50 text-violet-600 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-violet-600'}`}>
                  <Home className="w-5 h-5" />
                  <span className="hidden md:block">Home</span>
                </Link>
                <Link to="/create" className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${isActive('/create') ? 'bg-violet-50 text-violet-600 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-violet-600'}`}>
                  <PlusCircle className="w-5 h-5" />
                  <span className="hidden md:block">Offer</span>
                </Link>
                <Link to="/wallet" className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${isActive('/wallet') ? 'bg-violet-50 text-violet-600 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-violet-600'}`}>
                  <Wallet className="w-5 h-5" />
                  <span className="hidden md:block">Wallet</span>
                </Link>
                <div className="w-px h-6 bg-slate-200 mx-2 hidden md:block"></div>
                <Link to="/profile" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-slate-50 transition-all group">
                  <div className="w-8 h-8 rounded-full bg-gradient-secondary flex items-center justify-center text-white font-bold shadow-md">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-600 hover:text-violet-600 font-semibold px-4 py-2">Log in</Link>
                <Link to="/register" className="btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
