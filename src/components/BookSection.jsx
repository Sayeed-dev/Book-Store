import React from "react";
import { use } from "react";
import { Link } from "react-router-dom";

const books = fetch("/booksData.json").then((res) => res.json());
const BookSection = () => {
  const bookData = use(books);
  return (
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold text-center mt-10">Featured Books</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 px-4">
        {bookData.map((book) => (
          <Link
            to={`/BookDetails/${book.bookId}`}
            className="border border-gray-300 rounded-2xl"
            key={book.id} // Add a unique key prop for each book item         className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{book.bookName}</h3>
              <p className="text-gray-600">{book.author}</p>
              <p className="text-green-500 font-bold mt-2">
                Rating: {book.rating}
              </p>
              <div className="flex my-3">
                {book.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block bg-blue-100 text-green-800 text-xs font-semibold mr-2 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BookSection;
