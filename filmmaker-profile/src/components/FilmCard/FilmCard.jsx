import "./FilmCard.css";

function FilmCard({ title, year, genre, description }) {
  return (
    <button
      className="film"
      type="button"
    >
      <div 
        className="poster"
        style={{ "--h": 310 }}
      >
        <span className="tag">
          {genre}
        </span>
      </div>

      <div className="film__body">

        <h3>
          {title}
        </h3>

        <span className="film__meta">
          {year}
        </span>

        <p className="film__text">
          {description}
        </p>

        <span className="more">
          Learn more →
        </span>

      </div>
    </button>
  );
}


export default FilmCard;
