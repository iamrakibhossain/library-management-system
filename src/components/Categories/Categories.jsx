const categories = [
  "All",
  "Novel",
  "Programming",
  "Science",
  "Business",
  "Self Help",
  "Finance",
];

const Categories = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-center mb-8">
          Book Categories
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-blue-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;