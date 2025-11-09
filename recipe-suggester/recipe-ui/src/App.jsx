import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

const LOADING_MESSAGES = [
  "🔥 Igniting the culinary engines... Sparks of inspiration fly!",
  "🥕 Chopping cosmic veggies with laser precision...",
  "🌪️ Whisking up flavor whirlwinds—hold onto your apron!",
  "✨ Infusing ancient herb secrets from the spice vault...",
  "🍲 Simmering in the cauldron of creativity—bubbles of brilliance!",
  "🎨 Plating your masterpiece with artistic flair...",
  "🚀 Launching taste rockets to flavor orbit...",
  "💫 Polishing the final gem—perfection incoming!",
];

function App() {
  const [ingredients, setIngredients] = useState([]);
  const [newIngredient, setNewIngredient] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const addIngredient = (e) => {
    if (e.key === 'Enter' && newIngredient.trim()) {
      const newOnes = newIngredient
        .split(',')
        .map(ing => ing.trim())
        .filter(ing => ing.length > 0);
      setIngredients([...ingredients, ...newOnes]);
      setNewIngredient('');
    }
  };

  const removeIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

const suggestRecipe = async () => {
  if (ingredients.length === 0) {
    setError('Add some ingredients first!');
    return;
  }
  setError(null);
  setIsLoading(true);
  setRecipe(null);

  const interval = setInterval(() => {
    setCurrentMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
  }, 10000);

  try {
    console.log('Sending ingredients:', ingredients);
    console.log('Request start time:', new Date().toISOString());
    const response = await axios.post('http://localhost:8080/api/recipe/suggest', 
      { ingredients }, 
      { 
        timeout: 180000,  
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('Response received at:', new Date().toISOString());
    console.log('Recipe:', response.data);
    setRecipe(response.data);
  } catch (err) {
    console.error('Full error details:', {
      message: err.message,
      code: err.code,
      status: err.response?.status,
      data: err.response?.data
    });
    setError(`Oops! Kitchen's taking a while—try a simpler recipe? (${err.message})`);
  } finally {
    clearInterval(interval);
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-2xl mx-auto"
      >
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-8 animate-fade-in"
        >
          <h1 className="text-5xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
            AI Recipe Chef
          </h1>
          <p className="text-lg opacity-80">Whip up magic with your ingredients!</p>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 shadow-2xl mb-6 border border-gray-700/50"
        >
          <h2 className="text-2xl font-semibold mb-4 text-gray-300">Your Ingredients</h2>
          <div className="relative mb-4">
            <input
              type="text"
              value={newIngredient}
              onChange={(e) => setNewIngredient(e.target.value)}
              onKeyDown={addIngredient}
              placeholder="Type an ingredient and press Enter..."
              className="w-full p-3 pr-10 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-white placeholder-gray-400"
            />
            <motion.div
              whileHover={{ scale: 1.1, rotate: 90 }}
              className="absolute right-3 top-3 text-blue-400 cursor-default"
            >
              ➕
            </motion.div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {ingredients.map((ing, index) => (
              <motion.span
                key={index}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm flex items-center border border-blue-500/30"
              >
                {ing}
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => removeIngredient(index)}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  ×
                </motion.button>
              </motion.span>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={suggestRecipe}
            disabled={isLoading || ingredients.length === 0}
            className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-blue-500/25 transition-shadow"
          >
            {isLoading ? 'Cooking...' : `Generate Recipe (${ingredients.length} ingredients)`}
          </motion.button>
        </motion.section>

        <AnimatePresence>
          {isLoading && (
            <motion.section
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 shadow-2xl mb-6 border border-gray-700/50 animate-pulse-glow"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-blue-500 border-t-transparent"
                />
                <motion.p
                  key={currentMessageIndex}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-lg font-medium text-gray-300"
                >
                  {LOADING_MESSAGES[currentMessageIndex]}
                </motion.p>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 400 }}
                  className="mt-4 flex justify-center space-x-1"
                >
                  <motion.div className="w-2 h-2 bg-blue-500 rounded-full" animate={{ y: [-5, 5, -5] }} transition={{ duration: 0.8, repeat: Infinity }} />
                  <motion.div className="w-2 h-2 bg-purple-500 rounded-full" animate={{ y: [-5, 5, -5] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }} />
                  <motion.div className="w-2 h-2 bg-indigo-500 rounded-full" animate={{ y: [-5, 5, -5] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }} />
                </motion.div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="bg-red-900/50 text-red-300 p-4 rounded-xl mb-6 text-center border border-red-500/30"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Recipe Display */}
<AnimatePresence>
  {recipe && (
    <motion.section
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, y: 50, rotateX: -10 }}
      transition={{ duration: 0.6, type: 'spring' }}
      className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 shadow-2xl space-y-6 border border-gray-700/50"
    >
      <h2 className="text-3xl font-bold text-center bg-linear-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
        Your Recipe
      </h2>
      <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed prose-headings:text-green-300 prose-ul:text-blue-300 prose-li:ml-4">
        <ReactMarkdown components={{
          h2: ({ children }) => <h2 className="text-xl font-bold text-white border-b border-green-500/30 pb-2 mb-4">{children}</h2>,
          ul: ({ children }) => <ul className="list-disc space-y-1 text-sm">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal space-y-1 text-sm ml-4">{children}</ol>,
          li: ({ children }) => <li className="text-gray-200">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-green-400">{children}</strong>,
          em: ({ children }) => <em className="italic text-blue-300">{children}</em>,
          p: ({ children }) => <p className="mb-3 text-gray-200">{children}</p>,
        }}>
          {recipe}
        </ReactMarkdown>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => { setRecipe(null); setIngredients([]); }}
        className="w-full bg-gray-700/50 hover:bg-gray-600 text-gray-300 py-2 rounded-xl font-medium border border-gray-600 hover:border-gray-500 transition-all"
      >
        New Recipe
      </motion.button>
    </motion.section>
  )}
</AnimatePresence>
      </motion.div>
    </div> 
  );
}

export default App;