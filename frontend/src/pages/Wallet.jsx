import { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowDownLeft, ArrowUpRight, History, CreditCard } from 'lucide-react';

const Wallet = () => {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        };
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/users/wallet`, config);
        setWallet(data.wallet);
        setTransactions(data.transactions);
      } catch (error) {
        console.error('Error fetching wallet', error);
      }
    };
    fetchWallet();
  }, []);

  if (!wallet) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Wallet Balance Card - Super Premium Look */}
      <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0"></div>
        
        <div className="relative z-10 p-10 md:p-12 text-white">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm border border-white/20">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold tracking-wide text-white/90">TimeBank Wallet</h2>
            </div>
            <div className="px-4 py-1.5 bg-white/20 rounded-full text-xs font-bold tracking-wider uppercase border border-white/20 backdrop-blur-sm">
              Active Status
            </div>
          </div>
          
          <div className="mt-8">
            <p className="text-white/70 font-medium mb-2">Available Balance</p>
            <div className="flex items-baseline space-x-3">
              <span className="text-7xl font-extrabold tracking-tighter drop-shadow-lg">
                {(wallet.balance_minutes / 60).toFixed(1)}
              </span>
              <span className="text-2xl font-bold text-white/80">Hours</span>
            </div>
            <p className="mt-4 text-white/80 font-medium inline-flex items-center bg-black/10 px-4 py-2 rounded-full backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
              {wallet.balance_minutes} Total Minutes
            </p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="glass-card rounded-[2rem] overflow-hidden">
        <div className="p-8 border-b border-slate-100/50 flex items-center justify-between bg-white/50">
          <h3 className="text-2xl font-extrabold text-slate-800 flex items-center">
            <History className="w-6 h-6 mr-3 text-violet-500" />
            Transaction History
          </h3>
          <span className="bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1 rounded-full">
            {transactions.length} Records
          </span>
        </div>
        
        <div className="divide-y divide-slate-100/80 p-2">
          {transactions.map(tx => (
            <div key={tx._id} className="p-6 flex items-center justify-between hover:bg-white/60 transition-colors rounded-2xl m-2 group">
              <div className="flex items-center space-x-5">
                <div className={`p-4 rounded-2xl shadow-sm transition-transform group-hover:scale-110 ${tx.transaction_type === 'EARN' ? 'bg-gradient-to-br from-emerald-400 to-teal-500' : 'bg-gradient-to-br from-rose-400 to-pink-500'}`}>
                  {tx.transaction_type === 'EARN' ? (
                    <ArrowDownLeft className="w-6 h-6 text-white" />
                  ) : (
                    <ArrowUpRight className="w-6 h-6 text-white" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-lg text-slate-800 mb-1">{tx.description}</p>
                  <p className="text-sm font-medium text-slate-500 flex items-center">
                    <span className="bg-slate-100 px-2 py-0.5 rounded-md text-slate-600 mr-2">
                      {tx.related_listing ? tx.related_listing.title : 'System'}
                    </span>
                    {new Date(tx.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className={`text-2xl font-black tracking-tight ${tx.amount_minutes > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {tx.amount_minutes > 0 ? '+' : ''}{tx.amount_minutes} <span className="text-base font-bold opacity-70">min</span>
              </div>
            </div>
          ))}
          
          {transactions.length === 0 && (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <History className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-500 font-medium">No transactions recorded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
