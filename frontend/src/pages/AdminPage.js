import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  FileText, 
  Package, 
  Gamepad2,
  Calendar,
  Eye,
  Settings,
  BarChart3
} from 'lucide-react';
import axios from 'axios';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [blogPosts, setBlogPosts] = useState([]);
  const [fabPlugins, setFabPlugins] = useState([]);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'blog', 'plugin', 'game'
  const [editingItem, setEditingItem] = useState(null);
  
  const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  // Form states
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [blogResponse, pluginsResponse, gamesResponse] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/blog/posts?published_only=false`),
        axios.get(`${API_BASE_URL}/api/fab/plugins`),
        axios.get(`${API_BASE_URL}/api/games`)
      ]);
      
      setBlogPosts(blogResponse.data);
      setFabPlugins(pluginsResponse.data);
      setGames(gamesResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      
      // Données de démonstration pour l'admin panel
      setBlogPosts([
        {
          id: '1',
          title: 'Maîtriser Lumen dans UE5',
          excerpt: 'Guide complet sur le système d\'éclairage global révolutionnaire',
          published: true,
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Optimisation mobile UE5',
          excerpt: 'Techniques avancées pour iOS et Android',
          published: true,
          created_at: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: '3',
          title: 'Control Rig et animations',
          excerpt: 'Créer des animations procédurales complexes',
          published: false,
          created_at: new Date(Date.now() - 172800000).toISOString()
        }
      ]);
      
      setFabPlugins([
        {
          id: '1',
          name: 'Ultra Dynamic Sky',
          description: 'Système de ciel procédural avec météo dynamique',
          price: '$89.99',
          version: '4.2.7'
        },
        {
          id: '2',
          name: 'Advanced Locomotion System',
          description: 'Système de locomotion AAA complet',
          price: '$149.99',
          version: '4.1.3'
        }
      ]);
      
      setGames([
        {
          id: '1',
          title: 'Shadow Nexus',
          description: 'RPG dark fantasy avec magie des ombres',
          status: 'In Development',
          genre: 'Dark Fantasy RPG'
        },
        {
          id: '2',
          title: 'Stellar Frontier',
          description: 'Simulation spatiale avec exploration procédurale',
          status: 'Released',
          genre: 'Space Simulation'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = (type) => {
    setModalType(type);
    setEditingItem(null);
    setFormData({});
    setShowModal(true);
  };

  const handleEdit = (type, item) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item);
    setShowModal(true);
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      const endpoints = {
        blog: `/api/blog/posts/${id}`,
        plugin: `/api/fab/plugins/${id}`,
        game: `/api/games/${id}`
      };
      
      await axios.delete(`${API_BASE_URL}${endpoints[type]}`);
      await fetchData();
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Error deleting item. Please try again.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const endpoints = {
        blog: '/api/blog/posts',
        plugin: '/api/fab/plugins', 
        game: '/api/games'
      };
      
      const endpoint = `${API_BASE_URL}${endpoints[modalType]}`;
      
      if (editingItem) {
        await axios.put(`${endpoint}/${editingItem.id}`, formData);
      } else {
        await axios.post(endpoint, formData);
      }
      
      setShowModal(false);
      await fetchData();
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Error saving item. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={20} /> },
    { id: 'blog', label: 'Blog Posts', icon: <FileText size={20} /> },
    { id: 'plugins', label: 'FAB Plugins', icon: <Package size={20} /> },
    { id: 'games', label: 'Games', icon: <Gamepad2 size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  const renderForm = () => {
    switch (modalType) {
      case 'blog':
        return (
          <div className="ue-form">
            <div className="ue-form-group">
              <label className="ue-label">Title</label>
              <input
                type="text"
                className="ue-input"
                value={formData.title || ''}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Excerpt</label>
              <textarea
                className="ue-textarea"
                value={formData.excerpt || ''}
                onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                rows="3"
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Content</label>
              <textarea
                className="ue-textarea"
                value={formData.content || ''}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                rows="10"
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Tags (comma separated)</label>
              <input
                type="text"
                className="ue-input"
                value={formData.tags ? formData.tags.join(', ') : ''}
                onChange={(e) => setFormData({...formData, tags: e.target.value.split(',').map(tag => tag.trim())})}
              />
            </div>
            
            <div className="ue-form-group">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.published || false}
                  onChange={(e) => setFormData({...formData, published: e.target.checked})}
                />
                <span className="text-gray-300">Published</span>
              </label>
            </div>
          </div>
        );
        
      case 'plugin':
        return (
          <div className="ue-form">
            <div className="ue-form-group">
              <label className="ue-label">Name</label>
              <input
                type="text"
                className="ue-input"
                value={formData.name || ''}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Description</label>
              <textarea
                className="ue-textarea"
                value={formData.description || ''}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">FAB URL</label>
              <input
                type="url"
                className="ue-input"
                value={formData.fab_url || ''}
                onChange={(e) => setFormData({...formData, fab_url: e.target.value})}
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Version</label>
              <input
                type="text"
                className="ue-input"
                value={formData.version || ''}
                onChange={(e) => setFormData({...formData, version: e.target.value})}
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Price</label>
              <input
                type="text"
                className="ue-input"
                value={formData.price || ''}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                placeholder="e.g., $29.99 or Free"
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Category</label>
              <select
                className="ue-select"
                value={formData.category || ''}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                required
              >
                <option value="">Select Category</option>
                <option value="Development Tools">Development Tools</option>
                <option value="Environment">Environment</option>
                <option value="Animation">Animation</option>
                <option value="Materials">Materials</option>
                <option value="Networking">Networking</option>
                <option value="VFX">VFX</option>
              </select>
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Tags (comma separated)</label>
              <input
                type="text"
                className="ue-input"
                value={formData.tags ? formData.tags.join(', ') : ''}
                onChange={(e) => setFormData({...formData, tags: e.target.value.split(',').map(tag => tag.trim())})}
              />
            </div>
          </div>
        );
        
      case 'game':
        return (
          <div className="ue-form">
            <div className="ue-form-group">
              <label className="ue-label">Title</label>
              <input
                type="text"
                className="ue-input"
                value={formData.title || ''}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Description</label>
              <textarea
                className="ue-textarea"
                value={formData.description || ''}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Long Description</label>
              <textarea
                className="ue-textarea"
                value={formData.long_description || ''}
                onChange={(e) => setFormData({...formData, long_description: e.target.value})}
                rows="6"
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Genre</label>
              <input
                type="text"
                className="ue-input"
                value={formData.genre || ''}
                onChange={(e) => setFormData({...formData, genre: e.target.value})}
                required
              />
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Status</label>
              <select
                className="ue-select"
                value={formData.status || ''}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                required
              >
                <option value="">Select Status</option>
                <option value="Concept">Concept</option>
                <option value="In Development">In Development</option>
                <option value="Released">Released</option>
              </select>
            </div>
            
            <div className="ue-form-group">
              <label className="ue-label">Technologies (comma separated)</label>
              <input
                type="text"
                className="ue-input"
                value={formData.technologies ? formData.technologies.join(', ') : ''}
                onChange={(e) => setFormData({...formData, technologies: e.target.value.split(',').map(tech => tech.trim())})}
              />
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-20 bg-ue-dark">
      <div className="flex">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
          <nav>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`admin-nav-link w-full ${
                  activeTab === tab.id ? 'active' : ''
                }`}
              >
                <span className="flex items-center gap-3">
                  {tab.icon}
                  {tab.label}
                </span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="admin-content">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
              
              <div className="ue-grid ue-grid-3 mb-12">
                <div className="ue-card">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <FileText size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{blogPosts.length}</h3>
                      <p className="text-gray-400">Blog Posts</p>
                    </div>
                  </div>
                </div>
                
                <div className="ue-card">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                      <Package size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{fabPlugins.length}</h3>
                      <p className="text-gray-400">FAB Plugins</p>
                    </div>
                  </div>
                </div>
                
                <div className="ue-card">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                      <Gamepad2 size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{games.length}</h3>
                      <p className="text-gray-400">Games</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="ue-card">
                <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
                    <Calendar size={20} className="text-gray-400" />
                    <div>
                      <p className="text-gray-300">Welcome to your admin dashboard</p>
                      <p className="text-gray-500 text-sm">Manage your content from the sidebar navigation</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Blog Posts Tab */}
          {activeTab === 'blog' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Blog Posts</h1>
                <button
                  onClick={() => handleCreate('blog')}
                  className="ue-button flex items-center gap-2"
                >
                  <Plus size={20} />
                  Add Post
                </button>
              </div>
              
              <div className="ue-card overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-3 px-2">Title</th>
                      <th className="text-left py-3 px-2">Status</th>
                      <th className="text-left py-3 px-2">Created</th>
                      <th className="text-left py-3 px-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogPosts.map((post) => (
                      <tr key={post.id} className="border-b border-gray-800">
                        <td className="py-3 px-2">
                          <div>
                            <p className="font-medium">{post.title}</p>
                            <p className="text-gray-400 text-sm">{post.excerpt}</p>
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            post.published 
                              ? 'bg-green-900/30 text-green-400' 
                              : 'bg-yellow-900/30 text-yellow-400'
                          }`}>
                            {post.published ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-gray-400 text-sm">
                          {formatDate(post.created_at)}
                        </td>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEdit('blog', post)}
                              className="p-1 text-blue-400 hover:text-blue-300"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete('blog', post.id)}
                              className="p-1 text-red-400 hover:text-red-300"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Similar structure for plugins and games tabs */}
          {activeTab === 'plugins' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">FAB Plugins</h1>
                <button
                  onClick={() => handleCreate('plugin')}
                  className="ue-button flex items-center gap-2"
                >
                  <Plus size={20} />
                  Add Plugin
                </button>
              </div>
              
              <div className="ue-grid ue-grid-1 md:ue-grid-2 lg:ue-grid-3">
                {fabPlugins.map((plugin) => (
                  <div key={plugin.id} className="ue-card">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-bold">{plugin.name}</h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit('plugin', plugin)}
                          className="p-1 text-blue-400 hover:text-blue-300"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete('plugin', plugin.id)}
                          className="p-1 text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-3">{plugin.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-green-400 font-semibold">{plugin.price}</span>
                      <span className="text-gray-500 text-sm">v{plugin.version}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'games' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Games</h1>
                <button
                  onClick={() => handleCreate('game')}
                  className="ue-button flex items-center gap-2"
                >
                  <Plus size={20} />
                  Add Game
                </button>
              </div>
              
              <div className="ue-grid ue-grid-1 lg:ue-grid-2">
                {games.map((game) => (
                  <div key={game.id} className="ue-card">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold">{game.title}</h3>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="px-2 py-1 bg-blue-900/30 text-blue-400 text-xs rounded">
                            {game.status}
                          </span>
                          <span className="text-gray-500 text-xs">{game.genre}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit('game', game)}
                          className="p-1 text-blue-400 hover:text-blue-300"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete('game', game.id)}
                          className="p-1 text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm">{game.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl font-bold mb-8">Settings</h1>
              
              <div className="ue-card">
                <h2 className="text-xl font-bold mb-4">Site Configuration</h2>
                <p className="text-gray-400">Settings and configuration options will be available here.</p>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-ue-dark-gray border border-gray-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                  {editingItem ? 'Edit' : 'Create'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit}>
                {renderForm()}
                
                <div className="flex items-center gap-4 mt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="ue-button flex items-center gap-2"
                  >
                    <Save size={16} />
                    {loading ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="ue-button-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;