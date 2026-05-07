import { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Settings, Shield, Award, CheckCircle2 } from 'lucide-react';

const Profile = () => {
  const [profileData, setProfileData] = useState({
    bio: '',
    phone: '',
    skills: '',
    skills_wanted: '',
  });
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        };
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/users/profile`, config);
        setUser(data.user);
        setProfileData({
          bio: data.user.bio || '',
          phone: data.user.phone || '',
          skills: data.user.skills.join(', ') || '',
          skills_wanted: (data.user.skills_wanted || []).join(', ') || ''
        });
      } catch (error) {
        console.error('Error fetching profile', error);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      };
      
      const payload = {
        ...profileData,
        skills: profileData.skills.split(',').map(s => s.trim()).filter(Boolean),
        skills_wanted: profileData.skills_wanted.split(',').map(s => s.trim()).filter(Boolean)
      };

      await axios.put(`${import.meta.env.VITE_API_URL}/users/profile`, payload, config);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update profile');
    }
  };

  if (!user) return <div className="flex justify-center p-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div></div>;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Sidebar / User Info */}
        <div className="md:col-span-1 space-y-6">
          <div className="glass-card p-8 rounded-[2rem] text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-secondary -z-10"></div>
            
            <div className="w-24 h-24 bg-white rounded-full mx-auto mt-8 mb-4 border-4 border-white shadow-xl flex items-center justify-center text-3xl font-black text-transparent bg-clip-text bg-gradient-secondary">
              {user.username.charAt(0).toUpperCase()}
            </div>
            
            <h2 className="text-2xl font-extrabold text-slate-800">{user.username}</h2>
            <p className="text-slate-500 font-medium mb-6">{user.email}</p>
            
            <div className="flex flex-col space-y-3">
              <div className="flex items-center text-sm font-bold text-slate-600 bg-slate-100 p-3 rounded-xl">
                <Shield className="w-5 h-5 text-emerald-500 mr-2" />
                Verified Member
              </div>
              <div className="flex items-center text-sm font-bold text-slate-600 bg-slate-100 p-3 rounded-xl">
                <Award className="w-5 h-5 text-amber-500 mr-2" />
                Community Contributor
              </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Form */}
        <div className="md:col-span-2">
          <div className="glass-card p-8 md:p-10 rounded-[2rem]">
            <div className="flex items-center mb-8 border-b border-slate-100/50 pb-6">
              <div className="bg-violet-100 p-3 rounded-2xl text-violet-600 mr-4">
                <Settings className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-800">Profile Settings</h2>
            </div>
            
            {message && (
              <div className={`p-4 rounded-xl mb-8 font-bold flex items-center ${message.includes('success') ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                <CheckCircle2 className={`w-5 h-5 mr-2 ${message.includes('success') ? 'text-emerald-500' : 'text-rose-500'}`} />
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">About Me</label>
                <textarea
                  name="bio"
                  rows="4"
                  className="input-field resize-none"
                  value={profileData.bio}
                  onChange={handleChange}
                  placeholder="Tell the community a bit about yourself..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  className="input-field"
                  value={profileData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Skills I Have</label>
                  <input
                    type="text"
                    name="skills"
                    placeholder="e.g. Java, Cooking, Guitar"
                    className="input-field font-medium text-emerald-700 bg-emerald-50/50"
                    value={profileData.skills}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-slate-500 ml-1 mt-1 font-medium">Separate with commas.</p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Skills I Want to Learn</label>
                  <input
                    type="text"
                    name="skills_wanted"
                    placeholder="e.g. Python, French, Piano"
                    className="input-field font-medium text-violet-700 bg-violet-50/50"
                    value={profileData.skills_wanted}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-slate-500 ml-1 mt-1 font-medium">Separate with commas.</p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100/50 flex justify-end">
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
