"use client";

import { useFavorites } from "../contexts/FavoritesContext";

type FavoriteButtonProps = {
  serviceId: number;
};

export default function FavoriteButton({
  serviceId,
}: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const liked = isFavorite(serviceId);

  return (
    <button
      onClick={() => toggleFavorite(serviceId)}
      className="text-xl transition hover:scale-110 cursor-pointer"
      title={liked ? "Видалити з обраного" : "Додати в обране"}
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}