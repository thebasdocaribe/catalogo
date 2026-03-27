import { useState, useEffect } from "react";

function BookForm({ onAddBook, onUpdateBook, editingBook, onCancelEdit }) {
  // Estados controlados do formulário
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState("");
  const [genre, setGenre] = useState(""); // Gênero para filtrar livros

  // Quando um livro é selecionado para edição, o formulário é preenchido automaticamente.

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setDescription(editingBook.description);
      setCover(editingBook.cover);
    } else {
       // Limpa o formulário quando sai do modo de edição
      setTitle("");
      setAuthor("");
      setDescription("");
      setCover("");
      setGenre("");
    }
  }, [editingBook]);

  function handleSubmit(e) {
    e.preventDefault();

        // Validação obrigatória
    if (!title.trim() || !genre.trim()) {
      alert("Título e gênero são obrigatórios.");
      return;
    }

    // Objeto padronizado do livro
    const bookData = {
      id: editingBook ? editingBook.id : crypto.randomUUID(),
      title,
      author,
      description,
      cover,
      genre,
      favorite: editingBook ? editingBook.favorite : false
    };

    // Decide entre criar ou atualizar
    if (editingBook) {
      onUpdateBook(bookData);
    } else {
      onAddBook(bookData);
    }

    // Limpa após envio
    setTitle("");
    setAuthor("");
    setDescription("");
    setCover("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h2 className="text-xl font-bold mb-4">
        {editingBook ? "Editar Livro" : "Adicionar Livro"}
      </h2>

      {/* entrada de título */}
      <input className="w-full border p-2 mb-2"
        required
        type="text"
        placeholder="Título"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      {/* entrada de autor */}
      <input className="w-full border p-2 mb-2"
        type="text"
        placeholder="Autor"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />

      {/* entrada de url da capa */}
      <input className="w-full border p-2 mb-2"
        type="text"
        placeholder="URL da capa"
        value={cover}
        onChange={e => setCover(e.target.value)}
      />

      {/* entrada de descrição */}
      <textarea className="w-full border p-2 mb-2"
        placeholder="Descrição"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      {/* Filtro de gêneros de livros */}
      <select className="w-full border p-2 mb-2"
        required
        value={genre}
        onChange={e => setGenre(e.target.value)}
        >
        <option value="">Selecione um Gênero</option>
        <option value="Terror">Terror</option>
        <option value="Tragedia">Tragédia</option>
        <option value="Comedia">Comédia</option>
        <option value="Aventura">Aventura</option>
        <option value="Outros">Outros</option>
      </select>

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
        <button
            type="button"
            onClick={onCancelEdit}
            className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
          >
            Cancelar
        </button>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded ml-3"
            type="submit"
          >
            {editingBook ? "Salvar" : "Adicionar"}
        </button>
        </div>
    </form>
  );
}

export default BookForm;