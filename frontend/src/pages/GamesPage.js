import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Gamepad2, 
  Play, 
  Calendar, 
  Tag, 
  Search, 
  Filter,
  Eye,
  Clock,
  Trophy
} from 'lucide-react';
import axios from 'axios';

const GamesPage = () => {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [error, setError] = useState(null);

  const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  const { ref, inView } = useInView({ threshold: 0.3 });

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/games`);
        setGames(response.data);
        setFilteredGames(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching games:', error);
        // Utilisation des jeux de démonstration sans message d'erreur
        
        // Demo jeux inspirés des tendances actuelles
        const demoGames = [
          {
            id: '1',
            title: 'Shadow Nexus',
            description: 'RPG dark fantasy avec système de magie basé sur les ombres et combats en temps réel dans un monde post-apocalyptique.',
            long_description: 'Explorez un monde dévasté où la magie des ombres...',
            genre: 'Dark Fantasy RPG',
            status: 'In Development',
            featured_image: null,
            screenshots: [],
            videos: [],
            assets_3d: [],
            development_images: [],
            technologies: ['UE5', 'Nanite', 'Lumen', 'Chaos Physics', 'MetaSounds'],
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            title: 'Stellar Frontier',
            description: 'Simulation spatiale avec exploration de galaxies procédurales, commerce intergalactique et combats spatiaux épiques.',
            long_description: 'Commandant d\'un vaisseau spatial dans une galaxie infinie...',
            genre: 'Space Simulation',
            status: 'Released',
            featured_image: null,
            screenshots: [],
            videos: [],
            assets_3d: [],
            development_images: [],
            technologies: ['UE5', 'World Partition', 'Procedural Generation', 'Multiplayer'],
            created_at: new Date(Date.now() - 86400000).toISOString(),
            updated_at: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: '3',
            title: 'Chrono Legends',
            description: 'Action-RPG avec manipulation du temps, permettant de rembobiner, ralentir et accélérer pour résoudre puzzles et combats.',
            long_description: 'Maîtrisez le pouvoir du temps pour sauver le monde...',
            genre: 'Action RPG',
            status: 'In Development',
            featured_image: null,
            screenshots: [],
            videos: [],
            assets_3d: [],
            development_images: [],
            technologies: ['UE5', 'Custom Time System', 'Niagara', 'Control Rig'],
            created_at: new Date(Date.now() - 172800000).toISOString(),
            updated_at: new Date(Date.now() - 172800000).toISOString()
          },
          {
            id: '4',
            title: 'Neon Velocity',
            description: 'Course cyberpunk avec véhicules anti-gravité dans des mégalopoles verticales aux néons éclatants.',
            long_description: 'Foncez à travers les rues néon d\'une métropole futuriste...',
            genre: 'Cyberpunk Racing',
            status: 'Released',
            featured_image: null,
            screenshots: [],
            videos: [],
            assets_3d: [],
            development_images: [],
            technologies: ['UE5', 'Chaos Vehicle', 'Ray Tracing', 'Dynamic Weather'],
            created_at: new Date(Date.now() - 259200000).toISOString(),
            updated_at: new Date(Date.now() - 259200000).toISOString()
          },
          {
            id: '5',
            title: 'Mystic Realms',
            description: 'MMORPG fantastique avec création de sorts procédurale, guildes et raids dans des royaumes magiques expansifs.',
            long_description: 'Rejoignez des millions d\'aventuriers dans un monde magique...',
            genre: 'Fantasy MMORPG',
            status: 'Concept',
            featured_image: null,
            screenshots: [],
            videos: [],
            assets_3d: [],
            development_images: [],
            technologies: ['UE5', 'Dedicated Servers', 'Mass Entity', 'Cloud Save'],
            created_at: new Date(Date.now() - 345600000).toISOString(),
            updated_at: new Date(Date.now() - 345600000).toISOString()
          }
        ];
        
        setGames(demoGames);
        setFilteredGames(demoGames);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, [API_BASE_URL]);

  // Get all unique statuses and genres
  const allStatuses = ['all', ...new Set(games.map(game => game.status))];
  const allGenres = ['all', ...new Set(games.map(game => game.genre))];

  // Filter games based on search term, status, and genre
  useEffect(() => {
    let filtered = games;

    if (searchTerm) {
      filtered = filtered.filter(game =>
        game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(game => game.status === selectedStatus);
    }

    if (selectedGenre !== 'all') {
      filtered = filtered.filter(game => game.genre === selectedGenre);
    }

    setFilteredGames(filtered);
  }, [games, searchTerm, selectedStatus, selectedGenre]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Released':
        return 'bg-green-900/30 text-green-400 border-green-600/30';
      case 'In Development':
        return 'bg-blue-900/30 text-blue-400 border-blue-600/30';
      case 'Concept':
        return 'bg-yellow-900/30 text-yellow-400 border-yellow-600/30';
      default:
        return 'bg-gray-900/30 text-gray-400 border-gray-600/30';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mb-4"></div>
          <p className="text-gray-400">Loading games...</p>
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
              Game
              <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Portfolio
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Explore my collection of games built with Unreal Engine 5. From epic adventures 
              to innovative gameplay mechanics, each project showcases different aspects of game development.
            </p>
            <div className="flex items-center justify-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <Gamepad2 size={20} />
                <span>{games.length} Games</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy size={20} />
                <span>Award Winning</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>Regular Updates</span>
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
            className="max-w-5xl mx-auto"
          >
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search games..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="ue-input pl-12 w-full"
                />
              </div>

              {/* Status Filter */}
              <div className="relative">
                <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="ue-select pl-12 pr-8 min-w-40"
                >
                  {allStatuses.map(status => (
                    <option key={status} value={status}>
                      {status === 'all' ? 'All Status' : status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Genre Filter */}
              <div className="relative">
                <Tag size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="ue-select pl-12 pr-8 min-w-44"
                >
                  {allGenres.map(genre => (
                    <option key={genre} value={genre}>
                      {genre === 'all' ? 'All Genres' : genre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="text-gray-400 text-sm mb-8">
              {filteredGames.length} {filteredGames.length === 1 ? 'game' : 'games'} found
              {searchTerm && ` for "${searchTerm}"`}
              {selectedStatus !== 'all' && ` with status "${selectedStatus}"`}
              {selectedGenre !== 'all' && ` in "${selectedGenre}"`}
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

      {/* Games Grid */}
      <section className="ue-section pt-0">
        <div className="ue-container">
          {filteredGames.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🎮</div>
              <h3 className="text-2xl font-bold mb-4">No Games Found</h3>
              <p className="text-gray-400 mb-6">
                {searchTerm || selectedStatus !== 'all' || selectedGenre !== 'all'
                  ? 'Try adjusting your search or filter criteria'
                  : 'No games are available yet. Check back soon for exciting projects!'}
              </p>
              {(searchTerm || selectedStatus !== 'all' || selectedGenre !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedStatus('all');
                    setSelectedGenre('all');
                  }}
                  className="ue-button-secondary"
                >
                  Clear Filters
                </button>
              )}
            </motion.div>
          ) : (
            <div className="ue-grid ue-grid-1 lg:ue-grid-2">
              {filteredGames.map((game, index) => (
                <motion.article
                  key={game.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="ue-card group"
                >
                  {/* Game Image Placeholder */}
                  <div className="w-full h-64 bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-lg mb-6 flex items-center justify-center relative overflow-hidden">
                    <div className="text-white/30 text-5xl">🎮</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(game.status)}`}>
                          {game.status}
                        </span>
                        <span className="px-3 py-1 bg-gray-900/60 text-gray-300 rounded-full text-sm">
                          {game.genre}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Game Info */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                      <Calendar size={14} />
                      <span>{formatDate(game.created_at)}</span>
                      {game.updated_at !== game.created_at && (
                        <>
                          <span>•</span>
                          <span>Updated {formatDate(game.updated_at)}</span>
                        </>
                      )}
                    </div>

                    <h2 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                      {game.title}
                    </h2>

                    <p className="text-gray-400 mb-4 line-clamp-2">
                      {game.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  {game.technologies && game.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {game.technologies.slice(0, 4).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {game.technologies.length > 4 && (
                        <span className="text-gray-500 text-xs px-2 py-1">
                          +{game.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Link
                      to={`/games/${game.id}`}
                      className="flex-1 ue-button text-center flex items-center justify-center gap-2"
                    >
                      <Eye size={16} />
                      View Details
                    </Link>
                    
                    {game.status === 'Released' && (
                      <button className="ue-button-secondary px-4 py-2 flex items-center justify-center gap-2">
                        <Play size={16} />
                        Play
                      </button>
                    )}
                    
                    {game.status === 'In Development' && (
                      <button className="px-4 py-2 bg-yellow-900/30 text-yellow-400 border border-yellow-600/30 rounded-lg hover:bg-yellow-800/30 transition-colors flex items-center justify-center gap-2">
                        <Clock size={16} />
                        Coming Soon
                      </button>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Development Stats */}
      <section className="ue-section bg-gradient-to-r from-ue-dark-gray to-ue-gray">
        <div className="ue-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Development Journey</h2>
            <p className="text-gray-400">Milestones and achievements in game development</p>
          </motion.div>

          <div className="ue-grid ue-grid-2 lg:ue-grid-4">
            {[
              { icon: <Gamepad2 size={32} />, number: games.length, label: 'Games Created' },
              { icon: <Play size={32} />, number: games.filter(g => g.status === 'Released').length, label: 'Released Games' },
              { icon: <Clock size={32} />, number: games.filter(g => g.status === 'In Development').length, label: 'In Development' },
              { icon: <Trophy size={32} />, number: '3', label: 'Awards Won' },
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
              Ready to Create Your Game?
            </h2>
            <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">
              Looking for a skilled Unreal Engine developer for your next project? 
              Let's bring your game ideas to life with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="ue-button bg-white text-blue-600 hover:bg-gray-100">
                Start a Project
              </button>
              <Link to="/blog" className="ue-button-secondary border-white text-white hover:bg-white hover:text-blue-600">
                Read Development Blog
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default GamesPage;