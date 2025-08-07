import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Download, 
  ExternalLink, 
  Tag, 
  Star, 
  Search, 
  Filter, 
  DollarSign,
  Calendar,
  Package
} from 'lucide-react';
import axios from 'axios';

const FABPluginsPage = () => {
  const [plugins, setPlugins] = useState([]);
  const [filteredPlugins, setFilteredPlugins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [error, setError] = useState(null);

  const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  const { ref, inView } = useInView({ threshold: 0.3 });

  useEffect(() => {
    const fetchPlugins = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/fab/plugins`);
        setPlugins(response.data);
        setFilteredPlugins(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching FAB plugins:', error);
        setError('Failed to load plugins');
        
        // Demo plugins for showcase
        const demoPlugins = [
          {
            id: '1',
            name: 'Advanced Blueprint Toolkit',
            description: 'Comprehensive collection of Blueprint utilities and helper functions for rapid UE5 development.',
            fab_url: 'https://www.fab.com/listings/advanced-blueprint-toolkit',
            version: '2.1.0',
            price: '$29.99',
            images: [],
            category: 'Development Tools',
            tags: ['Blueprints', 'Utilities', 'Productivity', 'UE5'],
            created_at: new Date().toISOString()
          },
          {
            id: '2', 
            name: 'Procedural Landscape Generator',
            description: 'Create stunning, realistic landscapes with advanced noise algorithms and customizable parameters.',
            fab_url: 'https://www.fab.com/listings/procedural-landscape-generator',
            version: '1.5.2',
            price: '$49.99',
            images: [],
            category: 'Environment',
            tags: ['Landscapes', 'Procedural', 'Environment', 'Terrain'],
            created_at: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: '3',
            name: 'Cinematic Camera System',
            description: 'Professional camera tools for creating smooth cinematic sequences and gameplay cameras.',
            fab_url: 'https://www.fab.com/listings/cinematic-camera-system',
            version: '3.0.1',
            price: '$39.99',
            images: [],
            category: 'Animation',
            tags: ['Camera', 'Cinematics', 'Animation', 'Tools'],
            created_at: new Date(Date.now() - 172800000).toISOString()
          },
          {
            id: '4',
            name: 'Material Shader Pack',
            description: 'Collection of high-quality PBR shaders and materials for realistic rendering.',
            fab_url: 'https://www.fab.com/listings/material-shader-pack',
            version: '1.8.0',
            price: 'Free',
            images: [],
            category: 'Materials',
            tags: ['Materials', 'Shaders', 'PBR', 'Graphics'],
            created_at: new Date(Date.now() - 259200000).toISOString()
          },
          {
            id: '5',
            name: 'Multiplayer Framework',
            description: 'Robust networking solution for building multiplayer games with UE5.',
            fab_url: 'https://www.fab.com/listings/multiplayer-framework',
            version: '2.3.0',
            price: '$79.99',
            images: [],
            category: 'Networking',
            tags: ['Multiplayer', 'Networking', 'Framework', 'Systems'],
            created_at: new Date(Date.now() - 345600000).toISOString()
          },
          {
            id: '6',
            name: 'VFX Particle Library',
            description: 'Extensive collection of visual effects and particle systems for enhanced gameplay.',
            fab_url: 'https://www.fab.com/listings/vfx-particle-library',
            version: '1.4.3',
            price: '$34.99',
            images: [],
            category: 'VFX',
            tags: ['VFX', 'Particles', 'Effects', 'Graphics'],
            created_at: new Date(Date.now() - 432000000).toISOString()
          }
        ];
        
        setPlugins(demoPlugins);
        setFilteredPlugins(demoPlugins);
      } finally {
        setLoading(false);
      }
    };

    fetchPlugins();
  }, [API_BASE_URL]);

  // Get all unique categories
  const allCategories = ['all', ...new Set(plugins.map(plugin => plugin.category))];

  // Filter plugins based on search term and selected category
  useEffect(() => {
    let filtered = plugins;

    if (searchTerm) {
      filtered = filtered.filter(plugin =>
        plugin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plugin.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plugin.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(plugin => plugin.category === selectedCategory);
    }

    setFilteredPlugins(filtered);
  }, [plugins, searchTerm, selectedCategory]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mb-4"></div>
          <p className="text-gray-400">Loading FAB plugins...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section ref={ref} className="ue-section pt-10 pb-16">
        <div className="ue-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              FAB
              <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Plugins
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Professional Unreal Engine plugins and assets available on the FAB marketplace. 
              Enhance your development workflow with these powerful tools.
            </p>
            <div className="flex items-center justify-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <Package size={20} />
                <span>{plugins.length} Plugins</span>
              </div>
              <div className="flex items-center gap-2">
                <Star size={20} />
                <span>High Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Download size={20} />
                <span>Ready to Use</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="ue-section pt-0 pb-8">
        <div className="ue-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search plugins..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="ue-input pl-12 w-full"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="ue-select pl-12 pr-8 min-w-48"
                >
                  {allCategories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="text-gray-400 text-sm mb-8">
              {filteredPlugins.length} {filteredPlugins.length === 1 ? 'plugin' : 'plugins'} found
              {searchTerm && ` for "${searchTerm}"`}
              {selectedCategory !== 'all' && ` in "${selectedCategory}"`}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="ue-container mb-8">
          <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4 text-center text-yellow-400">
            <p>{error}</p>
            <p className="text-sm mt-2">Showing demo content for now</p>
          </div>
        </div>
      )}

      {/* Plugins Grid */}
      <section className="ue-section pt-0">
        <div className="ue-container">
          {filteredPlugins.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🔌</div>
              <h3 className="text-2xl font-bold mb-4">No Plugins Found</h3>
              <p className="text-gray-400 mb-6">
                {searchTerm || selectedCategory !== 'all'
                  ? 'Try adjusting your search or filter criteria'
                  : 'No plugins are available yet. Check back soon!'}
              </p>
              {(searchTerm || selectedCategory !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  className="ue-button-secondary"
                >
                  Clear Filters
                </button>
              )}
            </motion.div>
          ) : (
            <div className="ue-grid ue-grid-1 lg:ue-grid-2 xl:ue-grid-3">
              {filteredPlugins.map((plugin, index) => (
                <motion.div
                  key={plugin.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="ue-card group"
                >
                  {/* Plugin Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors mb-2">
                        {plugin.name}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Package size={14} />
                          v{plugin.version}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {formatDate(plugin.created_at)}
                        </span>
                      </div>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center gap-1 text-lg font-bold text-green-400">
                      {plugin.price !== 'Free' && <DollarSign size={18} />}
                      <span>{plugin.price}</span>
                    </div>
                  </div>

                  {/* Plugin Image Placeholder */}
                  <div className="w-full h-40 bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-white/30 text-4xl">🔌</div>
                  </div>

                  {/* Category Badge */}
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-blue-900/30 text-blue-400 text-sm rounded-full border border-blue-600/30">
                      {plugin.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {plugin.description}
                  </p>

                  {/* Tags */}
                  {plugin.tags && plugin.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {plugin.tags.slice(0, 4).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded"
                        >
                          <Tag size={10} />
                          {tag}
                        </span>
                      ))}
                      {plugin.tags.length > 4 && (
                        <span className="text-gray-500 text-xs px-2 py-1">
                          +{plugin.tags.length - 4} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <a
                      href={plugin.fab_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 ue-button text-center flex items-center justify-center gap-2"
                    >
                      <ExternalLink size={16} />
                      View on FAB
                    </a>
                    <button className="ue-button-secondary px-4 py-2 flex items-center justify-center">
                      <Star size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="ue-section bg-gradient-to-r from-ue-dark-gray to-ue-gray">
        <div className="ue-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Plugin Statistics</h2>
            <p className="text-gray-400">Quality metrics and performance data</p>
          </motion.div>

          <div className="ue-grid ue-grid-2 lg:ue-grid-4">
            {[
              { icon: <Package size={32} />, number: plugins.length, label: 'Total Plugins' },
              { icon: <Download size={32} />, number: '10K+', label: 'Downloads' },
              { icon: <Star size={32} />, number: '4.8', label: 'Average Rating' },
              { icon: <Tag size={32} />, number: allCategories.length - 1, label: 'Categories' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-blue-400 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold mb-2">{stat.number}</h3>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="ue-section bg-gradient-to-r from-ue-deep-blue via-ue-blue to-ue-light-blue">
        <div className="ue-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Have a Plugin Idea?
            </h2>
            <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">
              Looking for custom Unreal Engine plugins or tools? Let's discuss your project requirements 
              and build something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="ue-button bg-white text-blue-600 hover:bg-gray-100">
                Custom Development
              </button>
              <a
                href="https://www.fab.com"
                target="_blank"
                rel="noopener noreferrer"
                className="ue-button-secondary border-white text-white hover:bg-white hover:text-blue-600 inline-flex items-center justify-center gap-2"
              >
                Visit FAB Marketplace
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FABPluginsPage;