import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Welcome to Smart Library
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-lg"
        >
          Discover, Borrow and Manage Thousands of Books Easily.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-8 bg-white text-blue-600 px-8 py-3 rounded-lg font-bold"
        >
          Explore Books
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;