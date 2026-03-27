//import dos hooks do react
import { useState, useEffect } from "react";
//import dos componentes externos
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";
import Modal from "../components/Modal";

function Home() {

    // Livro padrão exibido sempre na aplicação
    const defaultBook = {
        id: "duna-default",
        title: "Duna",
        author: "Frank Herbert",
        description: "Sci-fi sobre política e religião",
        cover: "https://m.media-amazon.com/images/I/81zN7udGRUL._AC_UF1000,1000_QL80_.jpg",
        favorite: false
    };

    // Inicialização com dados do localStorage
    const [books, setBooks] = useState(() => {
        const saved = localStorage.getItem("favorites");

            if (saved) {
            const favorites = JSON.parse(saved);

            return [defaultBook, ...favorites];
        }

        return [defaultBook];
    });

    const [editingBook, setEditingBook] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Salva apenas favoritos
    useEffect(() => {
        const favorites = books
            .filter(book => book.favorite && book.id !== "duna-default");
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [books]);

    function addBook(book) {
        // Adiciona novo livro ao catálogo
        setBooks(prev => [...prev, book]);
    }

    function deleteBook(id) {
        // Remove livro pelo ID
        setBooks(prev => prev.filter(book => book.id !== id));
    }

    function startEdit(book) {
        // Abre modal em modo de edição
        setEditingBook(book);
        setIsModalOpen(true);
    }

    function cancelEdit() {
        // Sai do modo edição
        setEditingBook(null);
    }

    function updateBook(updatedBook) {
        // Atualiza livro ja existente
        setBooks(prev =>
            prev.map(book =>
                book.id === updatedBook.id ? updatedBook : book
            )
        );
        setEditingBook(null);
    }

    function toggleFavorite(id) {
        // Alterna o estado de favorito
        setBooks(prev =>
            prev.map(book =>
                book.id === id
                    ? { ...book, favorite: !book.favorite }
                    : book
            )
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-10">
            <h1 className="text-3xl font-bold mb-6">
                Catálogo de Livros
            </h1>

            {isModalOpen && (
                <Modal onClose={() => {
                    setIsModalOpen(false);
                    cancelEdit();
                }}>
                    <BookForm 
                    onAddBook={(book) => {
                        addBook(book);
                        setIsModalOpen(false);
                    }}
                    onUpdateBook={(book) => {
                        updateBook(book);
                        setIsModalOpen(false);
                    }}
                    editingBook={editingBook}
                    onCancelEdit={() => {
                        cancelEdit();
                        setIsModalOpen(false);
                    }}
                    />
                </Modal>
            )}

            <button
                onClick={() => {
                    setEditingBook(null); // garantindo modo "novo"
                    setIsModalOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-lg mb-6 shadow"
                >
                + Adicionar Livro
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {books.map(book => (
                    <BookCard 
                        key={book.id} 
                        book={book} 
                        onDelete={deleteBook}
                        onEdit={startEdit}
                        onToggleFavorite={toggleFavorite}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;