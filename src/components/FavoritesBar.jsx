function FavoritesBar({ books, onToggleFavorite }) {
  // Filtra apenas livros favoritados
  const favoriteBooks = books.filter(book => book.favorite);

  // Se não houver favoritos, não renderiza nada
  if (favoriteBooks.length === 0) return null;

  return (
    <div className="mb-6 bg-[#EBC66B] p-4 rounded-lg shadow-2xs">
      <h2 className="text-lg font-bold mb-3">⭐ Favoritos</h2>

      <div className="flex gap-4 overflow-x-auto">
        {favoriteBooks.map(book => (
          <div className="min-w-[120px] bg-white rounded shadow p-2 text-center "
            key={book.id}
          >
            <img
              src={book.cover}
              alt={book.title}
              className="h-24 w-full object-cover rounded mb-1"
            />

            <p className="text-xs font-semibold">{book.title}</p>

            <button className="text-yellow-500 text-sm text-2xl"
              onClick={() => onToggleFavorite(book.id)}
            >
              ★
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FavoritesBar;