import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle2, Clock, Zap, Star, ArrowRight, Hourglass, Repeat, UserPlus } from 'lucide-react';

const Home = () => {
  const [services, setServices] = useState([]);
  const [stats, setStats] = useState({ provided_count: 0, received_count: 0 });
  const [wallet, setWallet] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        };
        const [servicesRes, statsRes, userRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/services`, config),
          axios.get(`${import.meta.env.VITE_API_URL}/users/stats`, config),
          axios.get(`${import.meta.env.VITE_API_URL}/users/profile`, config)
        ]);
        
        setServices(servicesRes.data);
        setStats(statsRes.data);
        setWallet(userRes.data.wallet);
      } catch (error) {
        console.error('Error fetching data', error);
      }
    };
    fetchData();
  }, []);

  const handleRequest = async (id) => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      };
      await axios.post(`${import.meta.env.VITE_API_URL}/services/${id}/request`, {}, config);
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Error requesting barter');
    }
  };

  const handleApprove = async (id) => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      };
      await axios.post(`${import.meta.env.VITE_API_URL}/services/${id}/approve`, {}, config);
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Error approving barter');
    }
  };

  const handleComplete = async (id) => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      };
      await axios.post(`${import.meta.env.VITE_API_URL}/services/${id}/complete`, {}, config);
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Error completing barter');
    }
  };

  return (
    <div className="space-y-10">
      {/* Dashboard Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-violet-400/20 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Time Wealth</p>
              <div className="flex items-baseline space-x-1">
                <p className="text-4xl font-extrabold text-slate-800">
                  {wallet ? (wallet.balance_minutes / 60).toFixed(1) : 0}
                </p>
                <span className="text-lg font-medium text-slate-500">hrs</span>
              </div>
            </div>
            <div className="bg-gradient-primary p-4 rounded-2xl text-white shadow-lg shadow-violet-500/30">
              <Clock className="w-8 h-8" />
            </div>
          </div>
        </div>
        
        <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/20 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Barters Given</p>
              <p className="text-4xl font-extrabold text-slate-800">{stats.provided_count}</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-4 rounded-2xl text-white shadow-lg shadow-emerald-500/30">
              <Zap className="w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/20 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Barters Received</p>
              <p className="text-4xl font-extrabold text-slate-800">{stats.received_count}</p>
            </div>
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-4 rounded-2xl text-white shadow-lg shadow-amber-500/30">
              <Star className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Barters List */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800">Skill Barter Board</h2>
          <div className="bg-slate-200/50 px-4 py-2 rounded-full text-sm font-bold text-slate-600 backdrop-blur-sm">
            {services.length} Active
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service._id} className="glass-card rounded-3xl p-6 flex flex-col group hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300 border-white/60 relative overflow-hidden">
              
              {/* Status Badge */}
              <div className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-xl text-xs font-bold uppercase tracking-wider z-10
                ${service.status === 'open' ? 'bg-emerald-100 text-emerald-700' : 
                  service.status === 'requested' ? 'bg-amber-100 text-amber-700' : 
                  'bg-blue-100 text-blue-700'}">
                {service.status}
              </div>

              <div className="flex flex-col space-y-4 mb-4 mt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-slate-200 to-slate-300 flex items-center justify-center text-slate-700 font-bold text-sm shadow-inner">
                      {service.owner.username.charAt(0).toUpperCase()}
                    </div>
                    <span className="ml-2.5 text-sm font-semibold text-slate-700">{service.owner.username}</span>
                  </div>
                  <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-slate-500 mr-1.5" />
                    <span className="text-xs font-bold text-slate-700">{service.duration_minutes}m</span>
                  </div>
                </div>

                {/* The Skill Barter Visualization */}
                <div className="flex items-center justify-between bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex flex-col items-center flex-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 mb-1">Teaches</span>
                    <span className="text-emerald-600 font-black text-center">{service.offering_skill}</span>
                  </div>
                  <div className="px-2">
                    <Repeat className="w-5 h-5 text-slate-300" />
                  </div>
                  <div className="flex flex-col items-center flex-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 mb-1">Learns</span>
                    <span className="text-fuchsia-600 font-black text-center">{service.requesting_skill}</span>
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-extrabold text-slate-800 mb-2 leading-tight group-hover:text-violet-600 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-slate-600 mb-6 flex-grow text-sm leading-relaxed">
                {service.description}
              </p>
              
              {/* Action Buttons */}
              <div className="mt-auto pt-4 border-t border-slate-100">
                {service.owner._id !== user._id ? (
                  /* Viewer is NOT the owner */
                  service.status === 'open' ? (
                    <button 
                      onClick={() => handleRequest(service._id)}
                      className="w-full btn-primary group/btn flex items-center justify-center bg-gradient-secondary"
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      <span>Request Barter</span>
                    </button>
                  ) : service.status === 'requested' && service.requested_by?._id === user._id ? (
                    <button disabled className="w-full bg-amber-50 text-amber-600 font-semibold py-3 px-6 rounded-xl border border-amber-200 flex items-center justify-center">
                      <Hourglass className="w-4 h-4 mr-2 animate-pulse" />
                      Waiting for Approval
                    </button>
                  ) : service.status === 'accepted' && service.accepted_by?._id === user._id ? (
                    <button disabled className="w-full bg-blue-50 text-blue-600 font-semibold py-3 px-6 rounded-xl border border-blue-200">
                      Barter Approved!
                    </button>
                  ) : (
                    <button disabled className="w-full bg-slate-100 text-slate-400 font-semibold py-3 px-6 rounded-xl cursor-not-allowed">
                      Unavailable
                    </button>
                  )
                ) : (
                  /* Viewer IS the owner */
                  service.status === 'open' ? (
                    <div className="w-full bg-slate-50 text-slate-500 font-semibold py-3 px-6 rounded-xl border border-slate-200 flex items-center justify-center">
                      Waiting for requests...
                    </div>
                  ) : service.status === 'requested' ? (
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-center text-amber-600">
                        {service.requested_by?.username} wants to barter!
                      </p>
                      <button 
                        onClick={() => handleApprove(service._id)}
                        className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Approve Request
                      </button>
                    </div>
                  ) : service.status === 'accepted' ? (
                    <button 
                      onClick={() => handleComplete(service._id)}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      Mark Completed
                    </button>
                  ) : null
                )}
              </div>
            </div>
          ))}
          
          {services.length === 0 && (
            <div className="col-span-full py-16 text-center glass-card rounded-3xl">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Repeat className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">No active barters</h3>
              <p className="text-slate-500">Check back later or propose your own skill exchange.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
