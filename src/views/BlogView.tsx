import React, { useState } from 'react';
import { BookOpen, Calendar, User, Search, ArrowRight, X } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { BlogPost } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface BlogViewProps {
  posts: BlogPost[];
}

export const BlogView: React.FC<BlogViewProps> = ({ posts }) => {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const filteredPosts = posts.filter(post => {
    const titleMatch = post.title[language]?.toLowerCase().includes(searchQuery.toLowerCase()) || post.title['az']?.toLowerCase().includes(searchQuery.toLowerCase());
    const contentMatch = post.content[language]?.toLowerCase().includes(searchQuery.toLowerCase()) || post.content['az']?.toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || contentMatch;
  });

  return (
    <div id="blog-catalog-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
      
      {/* Blog Header */}
      <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
        <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
          {t('blog')}
        </h1>
        <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
        <p className="text-gray-400 text-sm font-sans">
          Təhlükəsizlik texnologiyalarındakı ən son inkişaflar, bələdçilər və sənaye xəbərləri.
        </p>
      </div>

      {/* Blog Search bar */}
      <div className="relative max-w-md mx-auto mb-12">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Məqalələri axtar..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-gray-950 border border-gray-850 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-500 transition-all font-sans"
        />
      </div>

      {/* Grid List */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 bg-gray-950/20 border border-gray-850 rounded-2xl">
          <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-sm font-sans">Axtarışa uyğun məqalə tapılmadı.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -6 }}
              className="bg-gradient-to-b from-[#0e1219] to-[#07090d] border border-gray-850 rounded-2xl overflow-hidden shadow-lg transition-all flex flex-col group"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-gray-950 relative">
                <img
                  src={post.image}
                  alt={post.title[language]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 px-2.5 py-0.5 bg-amber-500 text-black text-[9px] font-bold uppercase rounded-full tracking-wider">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-4 text-gray-500 text-[10px] font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-500" />
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-amber-500" />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="text-white font-sans font-bold text-base group-hover:text-amber-500 transition-colors line-clamp-2">
                    {post.title[language] || post.title['az']}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm line-clamp-3 font-sans leading-relaxed">
                    {post.excerpt[language] || post.excerpt['az']}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="text-amber-500 hover:text-amber-400 text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-1 group/btn transition-colors cursor-pointer text-left w-full pt-2 border-t border-gray-900"
                >
                  <span>Məqaləni Oxu</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0c0e14] border border-gray-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 bg-gray-950 border border-gray-800 hover:border-amber-500 rounded-full text-gray-400 hover:text-white transition-all z-10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Image */}
              <div className="aspect-[21/9] w-full overflow-hidden bg-gray-950">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title[language]}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Article Content */}
              <div className="p-6 sm:p-10 space-y-6">
                <div className="flex items-center gap-4 text-gray-500 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-full font-sans uppercase">
                    {selectedPost.category}
                  </span>
                  <span>{new Date(selectedPost.createdAt).toLocaleDateString()}</span>
                  <span>Yazar: {selectedPost.author}</span>
                </div>

                <h2 className="text-white font-sans font-extrabold text-xl sm:text-2xl lg:text-3xl tracking-tight leading-snug uppercase">
                  {selectedPost.title[language] || selectedPost.title['az']}
                </h2>

                <div className="w-12 h-1 bg-amber-500 rounded-full" />

                <div className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans space-y-4 whitespace-pre-wrap">
                  {selectedPost.content[language] || selectedPost.content['az']}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
