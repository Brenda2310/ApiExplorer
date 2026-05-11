interface TagHistoryProps {
  previousSearches: string[];
  onTagClick: (value: string) => void;
}

export const TagHistory = ({ previousSearches, onTagClick }: TagHistoryProps) => {
  if (previousSearches.length === 0) return null;

  return (
    <section className="history-container">
      <h2>Búsquedas recientes</h2>
      <ul className="history-tags">
        {previousSearches.map((search) => (
          <li
            key={search}
            className="tag"
            onClick={() => onTagClick(search)}
          >
            {search}
          </li>
        ))}
      </ul>
    </section>
  );
};