import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Hourglass } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="glass-card w-full max-w-md p-8 md:p-10 rounded-3xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-bl-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-fuchsia-500/10 rounded-tr-full -z-10"></div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-primary text-white shadow-xl shadow-violet-500/30 mb-6">
            <Hourglass className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Welcome Back</h2>
          <p className="text-slate-500 font-medium">Continue your time banking journey</p>
        </div>

        {error && (
          <div className="bg-rose-50/80 backdrop-blur-sm border border-rose-100 text-rose-600 p-4 rounded-xl mb-6 text-sm font-medium flex items-center">
            <div className="w-2 h-2 rounded-full bg-rose-500 mr-2 animate-pulse"></div>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Username</label>
            <input
              type="text"
              required
              placeholder="Enter your username"
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-end ml-1">
              <label className="text-sm font-semibold text-slate-700">Password</label>
              <a href="#" className="text-xs text-violet-600 font-medium hover:text-violet-700">Forgot password?</a>
            </div>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full btn-primary mt-4">
            Sign In
          </button>
        </form>
        
        <p className="mt-8 text-center text-slate-500 font-medium">
          Don't have an account?{' '}
          <Link to="/register" className="text-violet-600 font-bold hover:text-violet-700 hover:underline decoration-2 underline-offset-4 transition-all">
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
