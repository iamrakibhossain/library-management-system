import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  FaArrowLeft,
  FaStar,
  FaBookOpen,
  FaLanguage,
  FaCalendarAlt,
  FaBarcode,
  FaBuilding,
  FaLayerGroup,
} from "react-icons/fa";

import books from "../../data/books";
import BookCard from "../../components/BookCard/BookCard";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [borrowing, setBorrowing] = useState(false);

  const book = books.find((b) => String(b.id) === id);

  if (!book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-5 text-center">
        <h1 className="text-3xl font-bold text-gray-800">Book Not Found</h1>
        <p className="text-gray-500">
          The book you're looking for doesn't exist or may have been removed.
        </p>
        <Link
          to="/books"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Back to Books
        </Link>
      </div>
    );
  }

  const relatedBooks = books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 3);

  const handleBorrow = () => {
    setBorrowing(true);
    setTimeout(() => {
      setBorrowing(false);
      toast.success(`"${book.title}" has been requested for borrowing!`);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium mb-6 transition"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* Main Details Card */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-[380px_1fr] gap-10 p-6 md:p-10">
            {/* Cover Image */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 shadow-lg mx-auto w-full max-w-sm">
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-black/60 text-white">
                {book.category}
              </span>
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {book.title}
              </h1>
              <p className="text-lg text-gray-500 mt-2">by {book.author}</p>

              <div className="flex flex-wrap items-center gap-4 mt-4">
                <div className="flex items-center gap-1 text-yellow-500 font-semibold">
                  <FaStar />
                  {book.rating}
                  <span className="text-gray-400 font-normal">/ 5.0</span>
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    book.available
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {book.available
                    ? `Available (${book.availableCopies}/${book.totalCopies} copies)`
                    : "Currently Unavailable"}
                </span>
              </div>

              <p className="text-gray-600 leading-relaxed mt-6">
                {book.description}
              </p>

              {/* Meta grid */}
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3 text-gray-700">
                  <FaCalendarAlt className="text-blue-600" />
                  <span>
                    Published:{" "}
                    <span className="font-semibold">
                      {book.publishedYear}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FaBookOpen className="text-blue-600" />
                  <span>
                    Pages: <span className="font-semibold">{book.pages}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FaLanguage className="text-blue-600" />
                  <span>
                    Language:{" "}
                    <span className="font-semibold">{book.language}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FaBuilding className="text-blue-600" />
                  <span>
                    Publisher:{" "}
                    <span className="font-semibold">{book.publisher}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FaBarcode className="text-blue-600" />
                  <span>
                    ISBN: <span className="font-semibold">{book.isbn}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FaLayerGroup className="text-blue-600" />
                  <span>
                    Category:{" "}
                    <span className="font-semibold">{book.category}</span>
                  </span>
                </div>
              </div>

              {/* Action */}
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={handleBorrow}
                  disabled={!book.available || borrowing}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-8 py-3 rounded-lg transition"
                >
                  {borrowing ? "Requesting..." : "Borrow This Book"}
                </button>
                <Link
                  to="/books"
                  className="border border-gray-300 hover:border-blue-600 hover:text-blue-600 font-semibold px-8 py-3 rounded-lg transition"
                >
                  Browse More Books
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              More in {book.category}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedBooks.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
