import { useState, useEffect } from "react";

function BookForm({ onAddBook, onUpdateBook, editingBook, onCancelEdit }) {
  // Estados controlados do formulário
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState("");

  // Quando um livro é selecionado para edição,
  // o formulário é preenchido automaticamente.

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
    }
  }, [editingBook]);

  function handleSubmit(e) {
    e.preventDefault();

    // Objeto padronizado do livro
    const bookData = {
      id: editingBook ? editingBook.id : crypto.randomUUID(),
      title,
      author,
      description,
      cover,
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

      <input
        type="text"
        placeholder="Título"
        className="w-full border p-2 mb-2"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Autor"
        className="w-full border p-2 mb-2"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />

      <input
        type="text"
        placeholder="URL da capa"
        className="w-full border p-2 mb-2"
        value={cover}
        onChange={e => setCover(e.target.value)}
      />

      <textarea
        placeholder="Descrição"
        className="w-full border p-2 mb-2"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
        <button
            type="button"
            onClick={onCancelEdit}
            className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
          >
            Cancelar
        </button>

        <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded ml-3"
          >
            {editingBook ? "Salvar" : "Adicionar"}
        </button>
        </div>
    </form>
  );
}

export default BookForm;