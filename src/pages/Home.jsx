//import dos hooks do react
import { useState, useEffect } from "react";
//import dos componentes externos
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";
import Modal from "../components/Modal";
import FavoritesBar from "../components/FavoritesBar";

function Home() {

    // Livro padrão exibido sempre na aplicação
    const defaultBook = {
        id: "duna-default",
        title: "Duna",
        author: "Frank Herbert",
        description: "Sci-fi sobre política e religião",
        cover: "https://m.media-amazon.com/images/I/81zN7udGRUL._AC_UF1000,1000_QL80_.jpg",
        favorite: false,
        genre: "Aventura" //novo campo referente a feature de filtro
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
    const [selectedGenre, setSelectedGenre] = useState("");

    // Salva apenas favoritos
    useEffect(() => {
        const favorites = books
            .filter(book => book.favorite && book.id !== "duna-default");
        localStorage.setItem("favoritesBooks", JSON.stringify(favorites));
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

    const filteredBooks = selectedGenre
    ? books.filter(book => book.genre ===selectedGenre)
    : books;

    return (
        <div className="min-h-screen bg-gray-100 p-10">
            <h1 className="text-3xl font-bold mb-6">
                Catálogo de Livros
            </h1>

            <FavoritesBar 
                books={books}
                onToggleFavorite={toggleFavorite}
            />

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

            <div className="flex items-center mb-6">
                <button
                    onClick={() => {
                    setEditingBook(null);
                    setIsModalOpen(true);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-lg shadow"
                >
                    + Adicionar Livro
                </button>

                <select
                    className="border p-2 rounded ml-4"
                    value={selectedGenre}
                    onChange={e => setSelectedGenre(e.target.value)}
                >
                    <option value="">Todos os gêneros</option>
                    <option value="Terror">Terror</option>
                    <option value="Tragedia">Tragédia</option>
                    <option value="Comedia">Comédia</option>
                    <option value="Aventura">Aventura</option>
                    <option value="Outros">Outros</option>
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredBooks.map(book => (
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