const shows = [
  {
    id: 1,
    title: "Stranger Things",
    poster:
      "https://images.unsplash.com/photo-1517602302552-471fe67acf66?w=500",
  },
  {
    id: 2,
    title: "Money Heist",
    poster:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
  },
  {
    id: 3,
    title: "Dark",
    poster:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500",
  },
];

export default function TVShows() {
  return (
    <div className="tv-page">
      <h1>TV Shows</h1>

      <div className="tv-grid">
        {shows.map((show) => (
          <div key={show.id} className="tv-card">
            <img src={show.poster} alt={show.title} />
            <h3>{show.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}