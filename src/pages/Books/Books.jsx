import { useMemo, useState } from "react";
import { FaBookOpen } from "react-icons/fa";

import books from "../../data/books";
import BookCard from "../../components/BookCard/BookCard";
import Categories from "../../components/Categories/Categories";
import SearchBar from "../../components/SearchBar/SearchBar";

const Books = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const categoryMatch =
        selectedCategory === "All" || book.category === selectedCategory;

      const query = searchText.toLowerCase();
      const searchMatch =
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchText]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <FaBookOpen />
            Browse Our Collection
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">All Books</h1>
          <p className="mt-4 text-blue-100 max-w-xl mx-auto">
            Explore thousands of titles across every genre. Search, filter,
            and find your next great read.
          </p>
        </div>
      </section>

      <SearchBar searchText={searchText} setSearchText={setSearchText} />

      <Categories
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-600">
              Showing{" "}
              <span className="font-semibold text-gray-900">
                {filteredBooks.length}
              </span>{" "}
              of {books.length} books
            </p>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-gray-700">
                No Books Found 📚
              </h2>
              <p className="text-gray-500 mt-2">
                Try adjusting your search or category filter.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Books;
