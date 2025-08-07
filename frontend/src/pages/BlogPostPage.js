import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Tag, ArrowLeft, Share, BookOpen } from 'lucide-react';
import axios from 'axios';

const BlogPostPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/blog/posts/${id}`);
        setPost(response.data);
        
        // Fetch related posts
        const allPostsResponse = await axios.get(`${API_BASE_URL}/api/blog/posts?published_only=true`);
        const relatedPosts = allPostsResponse.data
          .filter(p => p.id !== id)
          .slice(0, 3);
        setRelatedPosts(relatedPosts);
        
        setError(null);
      } catch (error) {
        console.error('Error fetching blog post:', error);
        
        // Demo post for showcase
        const demoPost = {
          id,
          title: 'Getting Started with Unreal Engine 5 Blueprints',
          excerpt: 'Learn the basics of visual scripting in UE5 and create your first interactive blueprint system.',
          content: `
# Introduction to Unreal Engine 5 Blueprints

Unreal Engine 5's Blueprint system is a powerful visual scripting tool that allows developers to create complex game logic without writing traditional code. In this comprehensive guide, we'll explore the fundamentals of Blueprint programming and build our first interactive system.

## What are Blueprints?

Blueprints are visual scripts that use a node-based interface to create gameplay elements, interactive objects, and complex systems. They're perfect for:

- **Rapid Prototyping**: Quickly test ideas and iterate on game mechanics
- **Visual Logic**: See the flow of your program logic in a visual format  
- **Accessibility**: Enable designers and artists to implement gameplay features
- **Integration**: Seamlessly work alongside C++ code

## Setting Up Your First Blueprint

Let's start by creating a simple interactive object:

### Step 1: Create a New Blueprint Class

1. In the Content Browser, right-click and select "Blueprint Class"
2. Choose "Actor" as the parent class
3. Name your blueprint "BP_InteractiveObject"

### Step 2: Add Components

In the Blueprint editor:
- Add a **Static Mesh Component** for visual representation
- Add a **Box Collision Component** for interaction detection
- Add a **Point Light Component** for visual feedback

### Step 3: Implement Interaction Logic

We'll create a simple system that changes the object's color when the player approaches:

1. **Event Graph Setup**:
   - Use "Event BeginPlay" to initialize default values
   - Add "OnComponentBeginOverlap" event for the collision box
   - Connect to "Set Material" node to change appearance

2. **Visual Feedback**:
   - Create a smooth color transition using a Timeline
   - Add particle effects for enhanced visual impact
   - Implement sound cues for audio feedback

## Advanced Blueprint Concepts

### Blueprint Communication

Learn how Blueprints communicate with each other:

- **Direct Blueprint Communication**: Call functions between specific Blueprint instances
- **Event Dispatchers**: Broadcast events that multiple objects can listen to
- **Blueprint Interfaces**: Define contracts that multiple Blueprints can implement

### Data Management

Organize your game data effectively:

- **Variables**: Store and manipulate data within Blueprints
- **Data Tables**: Manage large datasets in spreadsheet format
- **Save Game System**: Persist player progress between sessions

### Performance Optimization

Keep your Blueprints running smoothly:

- **Event Tick Usage**: Minimize expensive operations in Tick events
- **Object Pooling**: Reuse objects instead of constantly spawning/destroying
- **LOD Systems**: Reduce complexity at distance

## Best Practices

### Organization
- Use clear, descriptive names for all nodes and variables
- Group related functionality into functions
- Add comments to explain complex logic sections

### Debugging
- Use Print String nodes for runtime debugging
- Leverage the Blueprint Debugger for step-through analysis
- Implement error handling for edge cases

### Collaboration
- Follow team naming conventions
- Document your Blueprint's purpose and usage
- Use Blueprint interfaces for team collaboration

## Real-World Example: Interactive Door System

Let's build a complete interactive door system:

\`\`\`
Components:
- Static Mesh (Door)
- Box Collision (Trigger Zone)
- Audio Component (Door Sounds)
- Timeline (Smooth Animation)

Logic Flow:
1. Player enters trigger zone
2. Check if player has required key
3. Play opening animation with Timeline
4. Trigger sound effects
5. Update door state variable
6. Handle closing after delay
\`\`\`

This system demonstrates multiple Blueprint concepts working together to create a polished gameplay feature.

## Next Steps

Now that you understand the basics, explore these advanced topics:

- **Blueprint Macros**: Reusable node collections
- **Blueprint Functions**: Modular, testable code blocks  
- **Custom Events**: Flexible communication system
- **Blueprint Nativization**: Compile Blueprints to C++ for performance

## Conclusion

Blueprints are an incredibly powerful tool that democratizes game development. They allow rapid iteration, visual debugging, and seamless collaboration between team members. Whether you're a programmer looking to prototype quickly or a designer wanting to implement your own features, mastering Blueprints is essential for Unreal Engine development.

Start with simple interactions and gradually build complexity. The visual nature of Blueprints makes it easy to understand and modify your game logic, leading to faster development cycles and more polished gameplay experiences.

Happy Blueprint scripting! 🎮
          `,
          featured_image: null,
          tags: ['UE5', 'Blueprints', 'Tutorial', 'Game Development'],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          published: true
        };
        
        setPost(demoPost);
        setRelatedPosts([
          {
            id: '2',
            title: 'Advanced Lighting Techniques in UE5',
            excerpt: 'Master dynamic lighting, global illumination, and create stunning visual effects.',
            tags: ['UE5', 'Lighting', 'Graphics']
          },
          {
            id: '3', 
            title: 'Building Multiplayer Games with UE5',
            excerpt: 'Step-by-step guide to implementing networking and multiplayer functionality.',
            tags: ['UE5', 'Multiplayer', 'Networking']
          }
        ]);
        setError('Post not found in database - showing demo content');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPost();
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

  const getReadingTime = (content) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readingTime} min read`;
  };

  const formatContent = (content) => {
    return content
      .split('\n')
      .map((paragraph, index) => {
        if (paragraph.trim().startsWith('# ')) {
          return (
            <h1 key={index} className="text-4xl font-bold mb-6 mt-8">
              {paragraph.replace('# ', '')}
            </h1>
          );
        } else if (paragraph.trim().startsWith('## ')) {
          return (
            <h2 key={index} className="text-3xl font-bold mb-4 mt-6">
              {paragraph.replace('## ', '')}
            </h2>
          );
        } else if (paragraph.trim().startsWith('### ')) {
          return (
            <h3 key={index} className="text-2xl font-bold mb-3 mt-5">
              {paragraph.replace('### ', '')}
            </h3>
          );
        } else if (paragraph.trim().startsWith('- ')) {
          return (
            <li key={index} className="text-gray-300 ml-6 mb-2">
              {paragraph.replace('- ', '')}
            </li>
          );
        } else if (paragraph.trim().startsWith('```')) {
          return (
            <pre key={index} className="bg-gray-900 border border-gray-700 rounded-lg p-4 my-4 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm">
                {paragraph.replace('```', '').trim()}
              </code>
            </pre>
          );
        } else if (paragraph.trim() && !paragraph.trim().startsWith('`')) {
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
          <p className="text-gray-400">Loading blog post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return <Navigate to="/blog" />;
  }

  return (
    <div className="min-h-screen py-20">
      {/* Back Button */}
      <div className="ue-container pt-6">
        <Link 
          to="/blog"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Blog</span>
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

      {/* Article Header */}
      <article className="ue-container max-w-4xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          {/* Featured Image Placeholder */}
          <div className="w-full h-64 md:h-80 bg-gradient-to-r from-ue-deep-blue to-ue-accent-blue rounded-xl mb-8 flex items-center justify-center">
            <div className="text-white/30 text-6xl">🎮</div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {post.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-6">
            <div className="flex items-center gap-2">
              <Calendar size={20} />
              <span>{formatDate(post.created_at)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={20} />
              <span>{getReadingTime(post.content)}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={20} />
              <span>Development Guide</span>
            </div>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-4 py-2 bg-blue-900/30 text-blue-400 text-sm rounded-full border border-blue-600/30"
                >
                  <Tag size={14} />
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Share Button */}
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg transition-colors">
            <Share size={16} />
            <span>Share Article</span>
          </button>
        </motion.header>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="prose prose-invert max-w-none"
        >
          <div className="text-lg leading-relaxed">
            {formatContent(post.content)}
          </div>
        </motion.div>

        {/* Article Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-gray-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">
                Published on {formatDate(post.created_at)}
              </p>
              {post.updated_at !== post.created_at && (
                <p className="text-gray-500 text-sm">
                  Last updated: {formatDate(post.updated_at)}
                </p>
              )}
            </div>
            
            <button className="ue-button-secondary text-sm">
              <Share size={16} className="mr-2" />
              Share
            </button>
          </div>
        </motion.footer>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="ue-section bg-gradient-to-b from-ue-dark to-ue-dark-gray">
          <div className="ue-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Related Posts</h2>
              <p className="text-gray-400">Continue learning with these related articles</p>
            </motion.div>

            <div className="ue-grid ue-grid-1 md:ue-grid-2 lg:ue-grid-3">
              {relatedPosts.map((relatedPost, index) => (
                <motion.div
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Link to={`/blog/${relatedPost.id}`} className="ue-card block group">
                    <div className="w-full h-32 bg-gradient-to-r from-ue-blue to-ue-light-blue rounded-lg mb-4 flex items-center justify-center">
                      <div className="text-white/30 text-3xl">📝</div>
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                      {relatedPost.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm mb-4">
                      {relatedPost.excerpt}
                    </p>
                    
                    {relatedPost.tags && (
                      <div className="flex flex-wrap gap-1">
                        {relatedPost.tags.slice(0, 2).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2 py-1 bg-blue-900/30 text-blue-400 text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="ue-section bg-gradient-to-r from-ue-deep-blue via-ue-blue to-ue-light-blue">
        <div className="ue-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Enjoyed This Article?
            </h2>
            <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">
              Get more development insights and tutorials delivered to your inbox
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
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;