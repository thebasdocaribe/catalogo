import { useState, useEffect } from "react";

function BookForm({ onAddBook, onUpdateBook, editingBook, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState("");

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setDescription(editingBook.description);
      setCover(editingBook.cover);
    }
  }, [editingBook]);

  function handleSubmit(e) {
    e.preventDefault();

    const bookData = {
      id: editingBook ? editingBook.id : crypto.randomUUID(),
      title,
      author,
      description,
      cover,
      favorite: false
    };

    if (editingBook) {
      onUpdateBook(bookData);
    } else {
      onAddBook(bookData);
    }

    setTitle("");
    setAuthor("");
    setDescription("");
    setCover("");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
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

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {editingBook ? "Salvar Alterações" : "Adicionar"}
      </button>

        {editingBook && (
            <button
                type="button"
                onClick={onCancelEdit}
                className="bg-gray-400 text-white px-4 py-2 rounded"
                >
                Cancelar edição
            </button>
        )}

    </form>
  );
}

export default BookForm;