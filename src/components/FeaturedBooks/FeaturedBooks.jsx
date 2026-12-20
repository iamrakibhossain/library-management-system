import { Link } from "react-router-dom";
import books from "../../data/books";
import BookCard from "../BookCard/BookCard";

const FeaturedBooks = ({ selectedCategory, searchText }) => {
  const filteredBooks = books.filter((book) => {
    const categoryMatch =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    const searchMatch =
      book.title.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author.toLowerCase().includes(searchText.toLowerCase()) ||
      book.category.toLowerCase().includes(searchText.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="text-4xl font-bold text-center mb-10">
          Featured Books
        </h2>

        {filteredBooks.length === 0 ? (
          <h2 className="text-center text-2xl text-red-500">
            No Books Found 📚
          </h2>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/books"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            View All Books
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBooks;