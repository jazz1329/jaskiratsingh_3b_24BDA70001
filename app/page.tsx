"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LibraryButton } from "@/components/library-button";

type Book = {
  id: number;
  title: string;
  author: string;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAuthor, setEditAuthor] = useState("");

  const filteredBooks = books.filter((book) => {
    if (!query.trim()) return true;
    const searchLower = query.toLowerCase();
    return (
      book.title.toLowerCase().includes(searchLower) ||
      book.author.toLowerCase().includes(searchLower)
    );
  });

  const handleAdd = () => {
    if (title.trim() && author.trim()) {
      const newBook: Book = {
        id: Date.now(),
        title: title.trim(),
        author: author.trim(),
      };
      setBooks([newBook, ...books]);
      setTitle("");
      setAuthor("");
    }
  };

  const handleRemove = (id: number) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const handleEdit = (book: Book) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditAuthor(book.author);
  };

  const handleSaveEdit = (id: number) => {
    if (editTitle.trim() && editAuthor.trim()) {
      setBooks(
        books.map((book) =>
          book.id === id
            ? { ...book, title: editTitle.trim(), author: editAuthor.trim() }
            : book
        )
      );
      setEditingId(null);
      setEditTitle("");
      setEditAuthor("");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditAuthor("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Library Management System
        </h1>

        {/* Search Section */}
        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search books by title or author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Add Book Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add New Book</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                type="text"
                placeholder="Book Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1"
              />
              <Input
                type="text"
                placeholder="Author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="flex-1"
              />
              <LibraryButton onClick={handleAdd} variant="add">
                Add Book
              </LibraryButton>
            </div>
          </CardContent>
        </Card>

        {/* Books Display */}
        <div className="space-y-4">
          {filteredBooks.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-gray-500">
                  {query
                    ? "No books match your search."
                    : "No books in the library. Add your first book!"}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredBooks.map((book) => (
              <Card key={book.id}>
                <CardContent className="pt-6">
                  {editingId === book.id ? (
                    <div className="flex gap-4 items-center">
                      <Input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="flex-1"
                      />
                      <Input
                        type="text"
                        value={editAuthor}
                        onChange={(e) => setEditAuthor(e.target.value)}
                        className="flex-1"
                      />
                      <LibraryButton
                        onClick={() => handleSaveEdit(book.id)}
                        variant="add"
                      >
                        Save
                      </LibraryButton>
                      <LibraryButton
                        onClick={handleCancelEdit}
                        variant="remove"
                      >
                        Cancel
                      </LibraryButton>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {book.title}
                        </h3>
                        <p className="text-gray-600">by {book.author}</p>
                      </div>
                      <div className="flex gap-2">
                        <LibraryButton
                          onClick={() => handleEdit(book)}
                          variant="edit"
                        >
                          Edit
                        </LibraryButton>
                        <LibraryButton
                          onClick={() => handleRemove(book.id)}
                          variant="remove"
                        >
                          Remove
                        </LibraryButton>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
