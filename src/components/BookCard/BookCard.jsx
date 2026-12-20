import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const BookCard = ({ book }) => {
  return (
    <Link
      to={`/books/${book.id}`}
      className="group block bg-white rounded-2xl shadow hover:shadow-xl transition-shadow duration-300 overflow-hidden"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-black/60 text-white">
          {book.category}
        </span>
        {book.rating && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-white/90 text-gray-800">
            <FaStar className="text-yellow-500" />
            {book.rating}
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">{book.author}</p>

        <div className="mt-4 flex items-center justify-between">
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              book.available
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600"
            }`}
          >
            {book.available ? "Available" : "Unavailable"}
          </span>

          <span className="text-sm font-semibold text-blue-600 group-hover:text-blue-700">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
