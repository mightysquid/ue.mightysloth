import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Clock, Tag, ArrowRight, Search, Filter } from 'lucide-react';
import axios from 'axios';

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [error, setError] = useState(null);

  const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  const { ref, inView } = useInView({ threshold: 0.3 });

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/blog/posts?published_only=true`);
        setPosts(response.data);
        setFilteredPosts(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        // Utilisation des données de démonstration sans message d'erreur
        // Demo posts inspirés du web UE5
        const demoPosts = [
          {
            id: '1',
            title: 'Débuter avec Lumen et l\'éclairage global dans UE5',
            excerpt: 'Guide complet pour maîtriser Lumen, le système d\'éclairage global révolutionnaire d\'Unreal Engine 5 pour des environnements photoréalistes.',
            content: 'Contenu détaillé sur Lumen...',
            featured_image: null,
            tags: ['UE5', 'Lumen', 'Lighting', 'Tutorial'],
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            published: true
          },
          {
            id: '2',
            title: 'Optimisation des performances pour le développement mobile UE5',
            excerpt: 'Techniques avancées pour optimiser vos jeux Unreal Engine 5 sur iOS et Android : from 60fps to battle-tested performance.',
            content: 'Guide d\'optimisation mobile...',
            featured_image: null,
            tags: ['UE5', 'Mobile', 'Performance', 'Optimization'],
            created_at: new Date(Date.now() - 86400000).toISOString(),
            updated_at: new Date(Date.now() - 86400000).toISOString(),
            published: true
          },
          {
            id: '3',
            title: 'Créer des animations procédurales avec Control Rig',
            excerpt: 'Découvrez Control Rig pour créer des animations procédurales complexes : IK, contraintes et systèmes d\'animation temps réel.',
            content: 'Tutorial Control Rig avancé...',
            featured_image: null,
            tags: ['UE5', 'Animation', 'Control Rig', 'Procedural'],
            created_at: new Date(Date.now() - 172800000).toISOString(),
            updated_at: new Date(Date.now() - 172800000).toISOString(),
            published: true
          },
          {
            id: '4',
            title: 'World Partition : Gérer des mondes ouverts massifs',
            excerpt: 'Maîtrisez World Partition pour créer des mondes ouverts de plusieurs km² avec streaming automatique et collaboration d\'équipe.',
            content: 'World Partition guide complet...',
            featured_image: null,
            tags: ['UE5', 'World Partition', 'Open World', 'Level Design'],
            created_at: new Date(Date.now() - 259200000).toISOString(),
            updated_at: new Date(Date.now() - 259200000).toISOString(),
            published: true
          },
          {
            id: '5',
            title: 'MetaHumans et personnages photoréalistes',
            excerpt: 'Guide pour intégrer MetaHuman Creator dans vos projets : création, customisation et animation de personnages ultra-réalistes.',
            content: 'MetaHumans tutorial complet...',
            featured_image: null,
            tags: ['UE5', 'MetaHumans', 'Characters', 'Realism'],
            created_at: new Date(Date.now() - 345600000).toISOString(),
            updated_at: new Date(Date.now() - 345600000).toISOString(),
            published: true
          }
        ];
        setPosts(demoPosts);
        setFilteredPosts(demoPosts);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [API_BASE_URL]);

  // Get all unique tags
  const allTags = ['all', ...new Set(posts.flatMap(post => post.tags || []))];

  // Filter posts based on search term and selected tag
  useEffect(() => {
    let filtered = posts;

    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (post.tags || []).some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedTag !== 'all') {
      filtered = filtered.filter(post =>
        (post.tags || []).includes(selectedTag)
      );
    }

    setFilteredPosts(filtered);
  }, [posts, searchTerm, selectedTag]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getReadingTime = (content) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readingTime} min read`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mb-4"></div>
          <p className="text-gray-400">Loading blog posts...</p>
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
              Development
              <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Blog
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Insights, tutorials, and behind-the-scenes content from my Unreal Engine journey. 
              Learn about game development, 3D art, and the latest UE5 techniques.
            </p>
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
                  placeholder="Search posts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="ue-input pl-12 w-full"
                />
              </div>

              {/* Tag Filter */}
              <div className="relative">
                <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="ue-select pl-12 pr-8 min-w-40"
                >
                  {allTags.map(tag => (
                    <option key={tag} value={tag}>
                      {tag === 'all' ? 'All Topics' : tag}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="text-gray-400 text-sm mb-8">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'} found
              {searchTerm && ` for "${searchTerm}"`}
              {selectedTag !== 'all' && ` in "${selectedTag}"`}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="ue-section pt-0">
        <div className="ue-container">
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4 mb-8 text-center text-yellow-400"
            >
              <p>{error}</p>
              <p className="text-sm mt-2">Showing demo content for now</p>
            </motion.div>
          )}

          {filteredPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-bold mb-4">No Posts Found</h3>
              <p className="text-gray-400 mb-6">
                {searchTerm || selectedTag !== 'all'
                  ? 'Try adjusting your search or filter criteria'
                  : 'No blog posts are available yet. Check back soon!'}
              </p>
              {(searchTerm || selectedTag !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTag('all');
                  }}
                  className="ue-button-secondary"
                >
                  Clear Filters
                </button>
              )}
            </motion.div>
          ) : (
            <div className="ue-grid ue-grid-1 lg:ue-grid-2 xl:ue-grid-3">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="ue-card group"
                >
                  {/* Featured Image Placeholder */}
                  <div className="w-full h-48 bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-lg mb-6 flex items-center justify-center">
                    <div className="text-white/30 text-4xl">🎮</div>
                  </div>

                  {/* Post Meta */}
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{formatDate(post.created_at)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{getReadingTime(post.content || post.excerpt)}</span>
                    </div>
                  </div>

                  {/* Post Title */}
                  <h2 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h2>

                  {/* Post Excerpt */}
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-blue-900/30 text-blue-400 text-xs rounded-full"
                        >
                          <Tag size={12} />
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="text-gray-500 text-xs px-2 py-1">
                          +{post.tags.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Read More Link */}
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group"
                  >
                    <span>Read More</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="ue-section bg-gradient-to-r from-ue-deep-blue via-ue-blue to-ue-light-blue">
        <div className="ue-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Stay Updated
            </h2>
            <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">
              Get the latest development insights, tutorials, and project updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 bg-white/20 text-white placeholder-white/70 focus:ring-2 focus:ring-white focus:bg-white/30 transition-all"
              />
              <button className="ue-button bg-white text-blue-600 hover:bg-gray-100">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-blue-200 mt-4">
              No spam, unsubscribe anytime
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;