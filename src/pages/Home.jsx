import { useState, useEffect } from "react";
// Importes dos componentes de exibição e criação de livros
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";

function Home() {

    // Estado responsável por armazenar e atualizar os livros
    const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : [
        {
            id: "1",
            title: "Duna",
            author: "Frank Herbert",
            description: "Sci-fi sobre política e religião",
            cover: "https://covers.openlibrary.org/b/id/8168696-L.jpg",
            favorite: false
        }
    ];
});
    const [editingBook, setEditingBook] = useState(null);

    // Função que adiciona um novo livro ao estado
    function addBook(book) {
        setBooks(prev => [...prev, book]);
    }

    // Remove um livro pelo id
    function deleteBook(id) {
        setBooks(prev => prev.filter(book => book.id !== id));
    }

    // Edita um livro pelo id 
    function startEdit(book) {
        setEditingBook(book);
    }

    function cancelEdit() {
        setEditingBook(null);
    }

    function updateBook(updatedBook) {
        setBooks(prev =>
            prev.map(book =>
            book.id === updatedBook.id ? updatedBook : book
            )
        );
        setEditingBook(null);
    }

    useEffect(() => {
        localStorage.setItem("books", JSON.stringify(books));
    }, [books]);

    return (
        // Container principal da página 
        <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-3xl font-bold mb-6">
            Catálogo de Livros
        </h1>

        {/* Formulário responsável por adicionar novos livros */}
        <BookForm 
        onAddBook={addBook} 
        onUpdateBook={updateBook}
        editingBook={editingBook}
        onCancelEdit={cancelEdit}
        />

        {/* Grid que renderiza os livros dinamicamente */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {books.map(book => (
            <BookCard 
            key={book.id} 
            book={book} 
            onDelete={deleteBook}
            onEdit={startEdit}
            />
            ))}
        </div>
        </div>
    );
    }

export default Home;