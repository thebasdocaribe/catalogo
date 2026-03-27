function BookCard({ book, onDelete, onEdit, onToggleFavorite }) {
  // Componente responsável por exibir as informações de um livro
  // e disparar ações de editar, excluir e favoritar.
  return (
    <div className="bg-white rounded shadow p-4">
       {/* Capa do livro */}
      <img className="h-40 w-full object-cover mb-3"
        src={book.cover}
        alt={book.title}
      />

      {/* Título e autor */}
      <h2 className="text-lg font-bold">{book.title}</h2>
      <p className="text-sm text-gray-600">{book.author}</p>

      <p className="text-xs text-blue-600 mt-1">
        {book.genre}
      </p>

      {/* Descrição */}
      <p className="mt-2 text-sm">{book.description}</p>

      {/* Ações */}
      <div className="flex gap-2 mt-3">
        <button className="bg-yellow-500 text-white px-3 py-1 rounded"
          onClick={() => onEdit(book)}
        >
          Editar
        </button>

        <button className="bg-red-500 text-white px-3 py-1 rounded"
          onClick={() => {
            // Confirmação de exclusão para evitar acidentes
            if (confirm("Deseja realmente excluir este livro?")) {
                onDelete(book.id);
            }
        }}
        >
          Excluir
        </button>

        <button className="mt-2 text-yellow-500"
          onClick={() => onToggleFavorite(book.id)}    
        >
          {book.favorite ? "★ Desfavoritar" : "☆ Favoritar"}
        </button>

      </div>
    </div>
  );
}

export default BookCard;