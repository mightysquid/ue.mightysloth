import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Code, 
  Gamepad2, 
  Layers, 
  Download, 
  ExternalLink, 
  ArrowRight,
  Star,
  Users,
  Trophy
} from 'lucide-react';
import axios from 'axios';

const HomePage = () => {
  const [recentBlogPosts, setRecentBlogPosts] = useState([]);
  const [featuredGames, setFeaturedGames] = useState([]);
  const [popularPlugins, setPopularPlugins] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.3 });
  const { ref: aboutRef, inView: aboutInView } = useInView({ threshold: 0.3 });
  const { ref: featuresRef, inView: featuresInView } = useInView({ threshold: 0.3 });
  const { ref: showcaseRef, inView: showcaseInView } = useInView({ threshold: 0.3 });

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [blogResponse, gamesResponse, pluginsResponse] = await Promise.all([
          axios.get(`${API_BASE_URL}/api/blog/posts?published_only=true`),
          axios.get(`${API_BASE_URL}/api/games`),
          axios.get(`${API_BASE_URL}/api/fab/plugins`)
        ]);

        setRecentBlogPosts(blogResponse.data.slice(0, 3));
        setFeaturedGames(gamesResponse.data.slice(0, 3));
        setPopularPlugins(pluginsResponse.data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching home data:', error);
        // Données de fallback réalistes
        setRecentBlogPosts([
          {
            id: '1',
            title: 'Maîtriser Nanite dans Unreal Engine 5.4',
            excerpt: 'Découvrez comment optimiser vos environnements avec la technologie Nanite pour des performances maximales et un rendu photoréaliste.',
            tags: ['UE5', 'Nanite', 'Performance'],
            created_at: new Date().toISOString()
          },
          {
            id: '2', 
            title: 'Création d\'effets VFX avec Niagara',
            excerpt: 'Guide complet pour créer des systèmes de particules avancés : feu, fumée, magie et explosions avec Niagara.',
            tags: ['UE5', 'VFX', 'Niagara'],
            created_at: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: '3',
            title: 'Blueprint vs C++ : Guide pratique 2024',
            excerpt: 'Quand utiliser Blueprint ou C++ ? Comparaison performance, productivité et maintenabilité pour vos projets UE5.',
            tags: ['UE5', 'Blueprint', 'C++'],
            created_at: new Date(Date.now() - 172800000).toISOString()
          }
        ]);
        
        setFeaturedGames([
          {
            id: '1',
            title: 'Neon Cyberpunk',
            description: 'Jeu d\'action cyberpunk avec ray tracing et environnements procéduraux dans une métropole futuriste.',
            status: 'In Development',
            genre: 'Action RPG',
            technologies: ['UE5', 'Ray Tracing', 'Nanite', 'Lumen']
          },
          {
            id: '2',
            title: 'Crystal Legends',
            description: 'RPG fantastique avec système de magie basé sur les cristaux et combats tactiques innovants.',
            status: 'Released',
            genre: 'Fantasy RPG', 
            technologies: ['UE5', 'Chaos Physics', 'MetaHumans']
          },
          {
            id: '3',
            title: 'Quantum Racer',
            description: 'Course futuriste anti-gravité avec véhicules customisables et pistes impossibles en 3D.',
            status: 'In Development',
            genre: 'Racing',
            technologies: ['UE5', 'Chaos Vehicle', 'World Partition']
          }
        ]);
        
        setPopularPlugins([
          {
            id: '1',
            name: 'Pro Material Suite',
            description: 'Collection de 500+ matériaux PBR photoréalistes : bois, métal, pierre, tissu avec variations procédurales.',
            price: '$59.99',
            category: 'Materials',
            fab_url: 'https://fab.com/pro-material-suite'
          },
          {
            id: '2', 
            name: 'Advanced AI Toolkit',
            description: 'Système d\'IA complet avec Behavior Trees, navigation intelligente et NPCs adaptatifs pour vos jeux.',
            price: '$79.99',
            category: 'AI Systems', 
            fab_url: 'https://fab.com/advanced-ai-toolkit'
          },
          {
            id: '3',
            name: 'Cinematic Camera Pro',
            description: 'Outils de caméra professionnels : dolly, grue, focus pulling automatique et 50+ presets cinéma.',
            price: '$44.99',
            category: 'Animation',
            fab_url: 'https://fab.com/cinematic-camera-pro'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, [API_BASE_URL]);

  const stats = [
    { icon: <Code size={32} />, number: '50+', label: 'Projects Completed' },
    { icon: <Users size={32} />, number: '1000+', label: 'Happy Users' },
    { icon: <Star size={32} />, number: '4.9', label: 'Average Rating' },
    { icon: <Trophy size={32} />, number: '10+', label: 'Awards Won' },
  ];

  const features = [
    {
      icon: <Gamepad2 size={48} />,
      title: 'Game Development',
      description: 'Creating immersive gaming experiences with Unreal Engine 5, from concept to completion.',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: <Layers size={48} />,
      title: '3D Asset Creation',
      description: 'High-quality 3D models, textures, and environments optimized for real-time rendering.',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: <Code size={48} />,
      title: 'Plugin Development',
      description: 'Custom Unreal Engine plugins and tools to enhance your development workflow.',
      color: 'from-pink-500 to-red-600'
    },
    {
      icon: <Download size={48} />,
      title: 'FAB Marketplace',
      description: 'Premium assets and plugins available on the Unreal Engine FAB marketplace.',
      color: 'from-red-500 to-orange-600'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="hero-section">
        <div className="particles-background">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${Math.random() * 3 + 3}s`,
              }}
            />
          ))}
        </div>
        
        <div className="ue-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="hero-content text-left"
            >
              <h1 className="hero-title">
                UE5 Developer
                <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                  & 3D Artist
                </span>
              </h1>
              <p className="hero-subtitle">
                Creating stunning games, immersive 3D experiences, and powerful tools 
                with Unreal Engine 5. Bringing imagination to life through code and creativity.
              </p>
              <div className="hero-cta">
                <Link to="/games" className="ue-button">
                  Explore Games
                  <ArrowRight className="inline ml-2" size={20} />
                </Link>
                <Link to="/fab-plugins" className="ue-button-secondary">
                  View Plugins
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-center h-96 bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-lg"
            >
              <div className="text-center text-white">
                <div className="text-6xl mb-4">🎮</div>
                <h3 className="text-2xl font-bold">UE5 Showcase</h3>
                <p className="text-blue-200">3D Scene Loading...</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="ue-section bg-gradient-to-r from-ue-dark-gray to-ue-gray">
        <div className="ue-container">
          <div className="ue-grid ue-grid-4">
            {[
              { icon: <Code size={32} />, number: '50+', label: 'Projects Completed' },
              { icon: <Users size={32} />, number: '1000+', label: 'Happy Users' },
              { icon: <Star size={32} />, number: '4.9', label: 'Average Rating' },
              { icon: <Trophy size={32} />, number: '10+', label: 'Awards Won' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-blue-400 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <h3 className="text-4xl font-bold mb-2">{stat.number}</h3>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="ue-section">
        <div className="ue-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              Passionate About
              <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Interactive Experiences
              </span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-12">
              With years of experience in Unreal Engine development, I specialize in creating 
              cutting-edge games, interactive 3D applications, and developer tools. My work 
              spans from indie game development to enterprise-level applications, always 
              pushing the boundaries of what's possible with real-time graphics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="ue-section bg-gradient-to-b from-ue-dark to-ue-dark-gray">
        <div className="ue-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What I Do</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From concept to deployment, I deliver comprehensive Unreal Engine solutions
            </p>
          </motion.div>

          <div className="ue-grid ue-grid-2 lg:grid-cols-4">
            {[
              {
                icon: <Gamepad2 size={48} />,
                title: 'Game Development',
                description: 'Creating immersive gaming experiences with Unreal Engine 5, from concept to completion.',
                color: 'from-blue-500 to-purple-600'
              },
              {
                icon: <Layers size={48} />,
                title: '3D Asset Creation',
                description: 'High-quality 3D models, textures, and environments optimized for real-time rendering.',
                color: 'from-purple-500 to-pink-600'
              },
              {
                icon: <Code size={48} />,
                title: 'Plugin Development',
                description: 'Custom Unreal Engine plugins and tools to enhance your development workflow.',
                color: 'from-pink-500 to-red-600'
              },
              {
                icon: <Download size={48} />,
                title: 'FAB Marketplace',
                description: 'Premium assets and plugins available on the Unreal Engine FAB marketplace.',
                color: 'from-red-500 to-orange-600'
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="ue-card text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Work Showcase */}
      <section ref={showcaseRef} className="ue-section">
        <div className="ue-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={showcaseInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Recent Work</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore my latest projects, blog posts, and marketplace offerings
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            {/* Featured Games */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={showcaseInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <Gamepad2 className="mr-3" size={28} />
                Latest Games
              </h3>
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="loading-spinner mb-4"></div>
                    <p className="text-gray-400">Loading games...</p>
                  </div>
                ) : featuredGames.length > 0 ? (
                  featuredGames.map((game) => (
                    <Link
                      key={game.id}
                      to={`/games/${game.id}`}
                      className="ue-card block group hover:scale-105 transition-transform duration-300"
                    >
                      <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-400">
                        {game.title}
                      </h4>
                      <p className="text-gray-400 text-sm">{game.description}</p>
                      <div className="mt-3 text-blue-400 text-sm flex items-center">
                        View Details <ExternalLink size={16} className="ml-2" />
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <p>No games available yet.</p>
                    <p className="text-sm mt-2">Check back soon for amazing projects!</p>
                  </div>
                )}
              </div>
              <Link to="/games" className="ue-button-secondary w-full mt-6 text-center block">
                View All Games
              </Link>
            </motion.div>

            {/* Recent Blog Posts */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={showcaseInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <Code className="mr-3" size={28} />
                Latest Posts
              </h3>
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="loading-spinner mb-4"></div>
                    <p className="text-gray-400">Loading posts...</p>
                  </div>
                ) : recentBlogPosts.length > 0 ? (
                  recentBlogPosts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.id}`}
                      className="ue-card block group hover:scale-105 transition-transform duration-300"
                    >
                      <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-400">
                        {post.title}
                      </h4>
                      <p className="text-gray-400 text-sm">{post.excerpt}</p>
                      <div className="mt-3 text-blue-400 text-sm flex items-center">
                        Read More <ArrowRight size={16} className="ml-2" />
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <p>No blog posts available yet.</p>
                    <p className="text-sm mt-2">Stay tuned for development insights!</p>
                  </div>
                )}
              </div>
              <Link to="/blog" className="ue-button-secondary w-full mt-6 text-center block">
                View All Posts
              </Link>
            </motion.div>

            {/* Popular Plugins */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={showcaseInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <Download className="mr-3" size={28} />
                Popular Plugins
              </h3>
              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="loading-spinner mb-4"></div>
                    <p className="text-gray-400">Loading plugins...</p>
                  </div>
                ) : popularPlugins.length > 0 ? (
                  popularPlugins.map((plugin) => (
                    <div key={plugin.id} className="ue-card group hover:scale-105 transition-transform duration-300">
                      <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-400">
                        {plugin.name}
                      </h4>
                      <p className="text-gray-400 text-sm mb-3">{plugin.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-400 font-semibold">
                          {plugin.price || 'Free'}
                        </span>
                        <a
                          href={plugin.fab_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <p>No plugins available yet.</p>
                    <p className="text-sm mt-2">Coming soon to FAB marketplace!</p>
                  </div>
                )}
              </div>
              <Link to="/fab-plugins" className="ue-button-secondary w-full mt-6 text-center block">
                View All Plugins
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="ue-section bg-gradient-to-r from-ue-deep-blue via-ue-blue to-ue-light-blue">
        <div className="ue-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={showcaseInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Let's collaborate on your next Unreal Engine project. From games to interactive experiences, 
              I'm here to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/games" className="ue-button bg-white text-blue-600 hover:bg-gray-100">
                View Portfolio
              </Link>
              <Link to="/blog" className="ue-button-secondary border-white text-white hover:bg-white hover:text-blue-600">
                Read Blog
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;