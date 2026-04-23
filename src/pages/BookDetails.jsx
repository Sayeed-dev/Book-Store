import React from "react";
import { useLoaderData } from "react-router";
import { useParams } from "react-router-dom";
import { useState } from "react";

const BookDetails = () => {
  const book = useLoaderData();
  const { id } = useParams();

  const expectedBook = book.find((b) => b.bookId == id);

  const [markedBooks, setMarkedBooks] = useState([]);

  const markHandler = (currentBook) => {
    const isAlreadyMarked = markedBooks.find((book) => {
      return book.bookId === currentBook.bookId;
    });
    if (isAlreadyMarked) {
      alert(`You have already marked this book: ${currentBook.bookName}`);
      return;
    } else {
      setMarkedBooks([...markedBooks, currentBook]);
      alert(`Book marked as read: ${currentBook.bookName}`);
    }
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-bold text-center mt-10">
        {expectedBook.bookName}
      </h1>
      <div className="flex flex-col md:flex-row items-center justify-center mt-10 gap-6">
        <img
          src={expectedBook.image}
          alt={expectedBook.bookName}
          className="w-64 h-96 object-cover rounded-lg shadow-md"
        />
        <div>
          <p className="text-2xl font-semibold">
            Author: {expectedBook.author}
          </p>
          <p className="text-xl font-semibold">
            Genre: {expectedBook.category}
          </p>
          <p className="text-lg font-semibold">Rating: {expectedBook.rating}</p>
          <p className="text-lg font-light">Review: {expectedBook.review}</p>
          <div className="flex my-3">
            {expectedBook.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block bg-blue-100 text-green-800 text-xs font-semibold mr-2 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="pages flex flex-col gap-2 mt-4">
            <p className="text-lg font-bold">
              Pages: {expectedBook.totalPages}
            </p>
            <p className="text-lg font-light">
              Published: {expectedBook.yearOfPublishing}
            </p>
          </div>
          <div className="buttons flex gap-2 mt-6">
            <button
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300"
              onClick={() => markHandler(expectedBook)}
            >
              Mark as Read
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 ">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
