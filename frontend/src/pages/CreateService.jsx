import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, Send, Repeat } from 'lucide-react';

const CreateService = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    offering_skill: '',
    requesting_skill: '',
    duration_minutes: 60
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      };
      await axios.post(`${import.meta.env.VITE_API_URL}/services`, formData, config);
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create listing');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="glass-card p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
        {/* Decorative BG elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-fuchsia-400/20 rounded-bl-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-400/20 rounded-tr-full -z-10"></div>

        <div className="flex items-center space-x-4 mb-10 border-b border-slate-100/50 pb-6">
          <div className="bg-gradient-primary p-3 rounded-2xl text-white shadow-lg shadow-violet-500/30">
            <Repeat className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800">Propose a Skill Barter</h2>
            <p className="text-slate-500 font-medium mt-1">Exchange what you know for what you want to learn</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Barter Title</label>
            <input
              type="text"
              name="title"
              required
              className="input-field text-lg font-medium"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., I'll teach you Java if you teach me Python"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-lg border border-slate-100 z-10">
              <Repeat className="w-5 h-5 text-violet-500" />
            </div>
            
            <div className="space-y-2 bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 relative">
              <label className="text-sm font-bold text-emerald-700 ml-1">Skill I Offer (I teach)</label>
              <input
                type="text"
                name="offering_skill"
                required
                className="input-field bg-white border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                value={formData.offering_skill}
                onChange={handleChange}
                placeholder="e.g. Java"
              />
            </div>

            <div className="space-y-2 bg-fuchsia-50/50 p-6 rounded-2xl border border-fuchsia-100 relative">
              <label className="text-sm font-bold text-fuchsia-700 ml-1">Skill I Request (I learn)</label>
              <input
                type="text"
                name="requesting_skill"
                required
                className="input-field bg-white border-fuchsia-200 focus:border-fuchsia-500 focus:ring-fuchsia-500"
                value={formData.requesting_skill}
                onChange={handleChange}
                placeholder="e.g. Python"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Details & Logistics</label>
            <textarea
              name="description"
              required
              rows="3"
              className="input-field resize-none leading-relaxed"
              value={formData.description}
              onChange={handleChange}
              placeholder="How do you want to structure the exchange? E.g., Zoom call, 30 minutes each..."
            />
          </div>

          <div className="space-y-2 w-1/2">
            <label className="text-sm font-bold text-slate-700 ml-1">Total Meeting Duration (Mins)</label>
            <input
              type="number"
              name="duration_minutes"
              required
              min="15"
              step="15"
              className="input-field font-medium text-lg text-slate-700"
              value={formData.duration_minutes}
              onChange={handleChange}
            />
          </div>

          <div className="pt-8 flex justify-end space-x-4 border-t border-slate-100/50">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-3 text-slate-500 font-bold hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex items-center shadow-fuchsia-500/30 hover:shadow-fuchsia-500/50"
            >
              <span>Publish Barter</span>
              <Send className="w-5 h-5 ml-2" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateService;
