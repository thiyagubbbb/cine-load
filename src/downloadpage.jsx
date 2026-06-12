export default function Downloads() {
  const downloads = [
    "Jana Nayagan",
    "Parasakthi",
    "Kaithi",
  ];

  return (
    <div className="downloads-page">
      <h1>My Downloads</h1>

      {downloads.map((movie, index) => (
        <div key={index} className="download-item">
          🎬 {movie}
        </div>
      ))}
    </div>
  );
}