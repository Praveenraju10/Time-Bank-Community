import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sparkles } from 'lucide-react';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="glass-card w-full max-w-md p-8 md:p-10 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/10 rounded-br-full -z-10"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-pink-500/10 rounded-tl-full -z-10"></div>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-secondary text-white shadow-xl shadow-cyan-500/30 mb-6">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Join TimeBank</h2>
          <p className="text-slate-500 font-medium">Create your account and start trading time</p>
        </div>

        {error && (
          <div className="bg-rose-50/80 backdrop-blur-sm border border-rose-100 text-rose-600 p-4 rounded-xl mb-6 text-sm font-medium flex items-center">
            <div className="w-2 h-2 rounded-full bg-rose-500 mr-2 animate-pulse"></div>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Username</label>
            <input
              type="text"
              required
              placeholder="Choose a username"
              className="input-field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
            <input
              type="password"
              required
              placeholder="Create a strong password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full btn-primary bg-gradient-secondary shadow-cyan-500/30 hover:shadow-cyan-500/50 mt-6">
            Create Account
          </button>
        </form>
        
        <p className="mt-8 text-center text-slate-500 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-cyan-600 font-bold hover:text-cyan-700 hover:underline decoration-2 underline-offset-4 transition-all">
            Log in instead
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
