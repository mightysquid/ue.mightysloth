import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Calendar, 
  Tag, 
  Play, 
  Download, 
  ExternalLink,
  Eye,
  Clock,
  Code,
  Image as ImageIcon,
  Video,
  Layers
} from 'lucide-react';
// import ThreeScene from '../components/ThreeScene';
import axios from 'axios';

const GameDetailPage = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  useEffect(() => {
    const fetchGame = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/games/${id}`);
        setGame(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching game:', error);
        
        // Demo game data for showcase
        const demoGame = {
          id,
          title: 'Ethereal Realms',
          description: 'An epic fantasy adventure through mystical lands filled with ancient magic and legendary creatures.',
          long_description: `
**Ethereal Realms** is an ambitious fantasy RPG that pushes the boundaries of what's possible with Unreal Engine 5. Set in a world where magic and technology collide, players embark on an epic journey through diverse realms, each with its own unique challenges and mysteries.

## Game Features

### Core Gameplay
- **Open World Exploration**: Vast landscapes powered by UE5's World Partition system
- **Dynamic Magic System**: Combine elements to create unique spells and abilities
- **Character Progression**: Deep skill trees with multiple specialization paths
- **Creature Companions**: Tame and train mystical beings to fight alongside you

### Technical Innovations
- **Nanite Virtualized Geometry**: Incredibly detailed environments without performance impact
- **Lumen Global Illumination**: Dynamic lighting that responds to magical effects
- **MetaHuman Characters**: Photorealistic NPCs with advanced facial animations
- **Chaos Physics**: Realistic destruction and magical interactions

### World & Lore
The game takes place across five distinct realms, each representing different aspects of existence:
- **Realm of Elements**: Where the fundamental forces of nature converge
- **Shadow Realm**: A dark dimension filled with ancient secrets
- **Crystal Caverns**: Underground networks of living crystal formations
- **Sky Islands**: Floating landmasses connected by magical bridges
- **The Nexus**: The central hub where all realms intersect

## Development Journey

### Pre-Production (6 months)
- Concept art and world design
- Core gameplay prototyping
- Technical pipeline establishment
- Story and character development

### Production Phase 1 (12 months)
- Core systems implementation
- First realm creation (Realm of Elements)
- Character controller and magic system
- Basic AI and creature behaviors

### Current Phase 2 (Ongoing)
- Additional realm development
- Advanced AI implementation
- Multiplayer foundation
- Performance optimization

## Behind the Scenes

The development of Ethereal Realms has been an incredible learning experience. Working with UE5's cutting-edge features like Nanite and Lumen has allowed us to create visuals that were previously impossible in real-time rendering.

### Art Pipeline
Our art team has developed a unique workflow combining traditional concept art with AI-assisted generation for rapid iteration. Each environment goes through multiple passes:
1. Initial concept and mood boards
2. Greyboxing in UE5
3. Detailed asset creation
4. Lighting and post-processing
5. Optimization and polishing

### Technical Challenges
One of the biggest challenges has been balancing visual fidelity with performance. We've implemented several custom systems:
- Dynamic LOD system for magical effects
- Streaming optimization for large worlds
- Custom shader work for magical materials
- AI behavior trees for complex creature interactions

## What's Next

We're currently in the middle of a major milestone, focusing on:
- **Multiplayer Integration**: Adding cooperative gameplay for up to 4 players
- **Advanced Combat**: Implementing combo systems and magical abilities
- **Story Integration**: Weaving narrative elements throughout the world
- **Beta Testing**: Preparing for community feedback and testing

The game is planned for release in late 2024, with early access beginning in mid-2024.
          `,
          genre: 'Fantasy RPG',
          status: 'In Development',
          featured_image: null,
          screenshots: [
            'screenshot1.jpg',
            'screenshot2.jpg', 
            'screenshot3.jpg',
            'screenshot4.jpg'
          ],
          videos: [
            'gameplay_trailer.mp4',
            'development_diary.mp4'
          ],
          assets_3d: [
            'character_model.fbx',
            'environment_assets.zip',
            'magical_effects.zip'
          ],
          development_images: [
            'concept_art1.jpg',
            'concept_art2.jpg',
            'early_prototype.jpg',
            'lighting_test.jpg'
          ],
          technologies: [
            'Unreal Engine 5',
            'Nanite',
            'Lumen',
            'MetaHumans',
            'World Partition',
            'Chaos Physics',
            'Blueprint Visual Scripting',
            'C++',
            'Niagara VFX',
            'MetaSounds'
          ],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        
        setGame(demoGame);
        setError('Game not found in database - showing demo content');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchGame();
    }
  }, [id, API_BASE_URL]);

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

  const formatContent = (content) => {
    return content
      .split('\n')
      .map((paragraph, index) => {
        if (paragraph.trim().startsWith('## ')) {
          return (
            <h2 key={index} className="text-3xl font-bold mb-4 mt-8">
              {paragraph.replace('## ', '')}
            </h2>
          );
        } else if (paragraph.trim().startsWith('### ')) {
          return (
            <h3 key={index} className="text-2xl font-bold mb-3 mt-6">
              {paragraph.replace('### ', '')}
            </h3>
          );
        } else if (paragraph.trim().startsWith('- ')) {
          return (
            <li key={index} className="text-gray-300 ml-6 mb-2">
              {paragraph.replace('- ', '')}
            </li>
          );
        } else if (paragraph.trim().startsWith('**') && paragraph.trim().endsWith('**')) {
          return (
            <p key={index} className="text-lg font-bold text-blue-400 mb-4">
              {paragraph.replace(/\*\*/g, '')}
            </p>
          );
        } else if (paragraph.trim()) {
          return (
            <p key={index} className="text-gray-300 mb-4 leading-relaxed">
              {paragraph.trim()}
            </p>
          );
        }
        return null;
      })
      .filter(Boolean);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mb-4"></div>
          <p className="text-gray-400">Loading game details...</p>
        </div>
      </div>
    );
  }

  if (!game) {
    return <Navigate to="/games" />;
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Eye size={16} /> },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon size={16} /> },
    { id: 'development', label: 'Development', icon: <Code size={16} /> },
    { id: 'assets', label: '3D Assets', icon: <Layers size={16} /> },
  ];

  return (
    <div className="min-h-screen py-20">
      {/* Back Button */}
      <div className="ue-container pt-6">
        <Link 
          to="/games"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Games</span>
        </Link>
      </div>

      {/* Error Message */}
      {error && (
        <div className="ue-container mb-8">
          <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4 text-center text-yellow-400">
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Game Header */}
      <section className="ue-container max-w-7xl mx-auto mb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Game Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className={`px-4 py-2 rounded-full text-sm border ${getStatusColor(game.status)}`}>
                {game.status}
              </span>
              <span className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm">
                {game.genre}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {game.title}
            </h1>

            <p className="text-xl text-gray-300 mb-6">
              {game.description}
            </p>

            <div className="flex items-center gap-6 text-gray-400 mb-8">
              <div className="flex items-center gap-2">
                <Calendar size={20} />
                <span>Started {formatDate(game.created_at)}</span>
              </div>
              {game.updated_at !== game.created_at && (
                <div className="flex items-center gap-2">
                  <Clock size={20} />
                  <span>Updated {formatDate(game.updated_at)}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              {game.status === 'Released' && (
                <button className="ue-button flex items-center gap-2">
                  <Play size={20} />
                  Play Now
                </button>
              )}
              
              {game.status === 'In Development' && (
                <button className="px-6 py-3 bg-blue-900/30 text-blue-400 border border-blue-600/30 rounded-lg hover:bg-blue-800/30 transition-colors flex items-center gap-2">
                  <Clock size={20} />
                  Coming Soon
                </button>
              )}
              
              <button className="ue-button-secondary flex items-center gap-2">
                <Download size={20} />
                Wishlist
              </button>
            </div>
          </motion.div>

          {/* 3D Scene */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* <ThreeScene showText={false} /> */}
            <div className="three-scene-placeholder" style={{
              height: '300px',
              background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#448aff',
              fontSize: '16px'
            }}>
              3D Scene (Temporarily Disabled)
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologies */}
      <section className="ue-container max-w-7xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Code size={20} />
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-3">
            {game.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-blue-900/30 text-blue-400 border border-blue-600/30 rounded-lg text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Tab Navigation */}
      <section className="ue-container max-w-7xl mx-auto mb-12">
        <div className="border-b border-gray-700">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-400 text-blue-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="ue-container max-w-7xl mx-auto">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-invert max-w-none"
          >
            <div className="text-lg leading-relaxed">
              {formatContent(game.long_description)}
            </div>
          </motion.div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Screenshots */}
              {game.screenshots.map((screenshot, index) => (
                <div
                  key={index}
                  className="aspect-video bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-lg flex items-center justify-center group cursor-pointer"
                >
                  <div className="text-white/30 text-3xl group-hover:text-white/50 transition-colors">
                    <ImageIcon size={48} />
                  </div>
                </div>
              ))}
              
              {/* Videos */}
              {game.videos.map((video, index) => (
                <div
                  key={index}
                  className="aspect-video bg-gradient-to-r from-ue-blue to-ue-light-blue rounded-lg flex items-center justify-center group cursor-pointer"
                >
                  <div className="text-white/30 text-3xl group-hover:text-white/50 transition-colors">
                    <Video size={48} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Development Tab */}
        {activeTab === 'development' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Development Process</h3>
              <div className="space-y-4">
                {game.development_images.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-video bg-gradient-to-r from-gray-800 to-gray-700 rounded-lg flex items-center justify-center"
                  >
                    <div className="text-gray-400 text-2xl">
                      <ImageIcon size={32} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6">Development Timeline</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-blue-400">Concept Phase</h4>
                    <p className="text-gray-400 text-sm">Initial ideation, concept art, and gameplay prototyping</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-blue-400">Pre-Production</h4>
                    <p className="text-gray-400 text-sm">Technical planning, asset pipeline, and core systems design</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-yellow-400">Production (Current)</h4>
                    <p className="text-gray-400 text-sm">Full development, content creation, and feature implementation</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-400">Polish & Release</h4>
                    <p className="text-gray-400 text-sm">Bug fixing, optimization, and final preparations</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 3D Assets Tab */}
        {activeTab === 'assets' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {game.assets_3d.map((asset, index) => (
                <div
                  key={index}
                  className="ue-card group cursor-pointer"
                >
                  <div className="aspect-square bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-lg flex items-center justify-center mb-4">
                    <Layers size={48} className="text-white/30 group-hover:text-white/50 transition-colors" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                    {asset.replace(/\.[^/.]+$/, '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </h4>
                  <p className="text-gray-400 text-sm mb-4">
                    3D asset file for download and use in Unreal Engine projects
                  </p>
                  <button className="ue-button-secondary w-full flex items-center justify-center gap-2">
                    <Download size={16} />
                    Download
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </section>

      {/* CTA Section */}
      <section className="ue-section bg-gradient-to-r from-ue-deep-blue via-ue-blue to-ue-light-blue mt-16">
        <div className="ue-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Interested in This Project?
            </h2>
            <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">
              Follow the development progress and be the first to know about updates and release dates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="ue-button bg-white text-blue-600 hover:bg-gray-100">
                Follow Development
              </button>
              <Link to="/games" className="ue-button-secondary border-white text-white hover:bg-white hover:text-blue-600">
                View More Games
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default GameDetailPage;