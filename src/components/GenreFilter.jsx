function GenreFilter({ genres }) {
  function handleGenre(genre) {
    console.log(`Filtering by  ${genre}`);
  }
  return (
    <div className="filters">
      <h2>Filter By Genre</h2>
      <div>
        {genres &&
          genres.map((val, index) => (
            <button key={index} onClick={(e) => handleGenre(val)}>
              {val}
            </button>
          ))}
      </div>
    </div>
  );
}

export default GenreFilter;
