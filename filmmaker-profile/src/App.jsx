import Navbar from "./components/Navbar/Navbar";
import FilmCard from "./components/FilmCard/FilmCard";
import Footer from "./components/Footer/Footer";
import Dialog from "./components/Dialog/Dialog";

function App(){
  // Array of films
  const films = [
  {
    title: "The Quiet Cartographer",
    year: "2023 · 11 min",
    genre: "Documentary",
    description:
      "A mapmaker records disappearing paths along a changing coastline.",
  },
  {
    title: "Lost Harbour",
    year: "2014 · 19 min",
    genre: "Drama",
    description:
      "A fictional drama about play, memory and an unexpected home encounter.",
  },
  {
    title: "After Garden",
    year: "2011 · 15 min",
    genre: "Documentary",
    description:
      "A fictional documentary about power, place and an unexpected factory encounter.",
  },
];

  return (
    <>
    // Navbar component 
    <Navbar />

    
     <section className="hero">
            <figure className="portrait" id="portrait">
                <img src="/assets/images/amina-adebayo.jpg" 
                     alt="Portrait for Director" />
            </figure>
        <div className="hero__text">
             <p className="eyebrow">Director</p>

             <h1 id="name">
             <span>Amina</span>
             <span>Adebayo</span>  </h1>

             <p className="tagline" id="tagline">Exploring memory, place, and what connects us.</p>

             <a className="btn" href="#films">Explore her films →</a>
        </div>


        </section>
    <main className="layout">
    <section id="films">
      <div class="head">
  <div>
    <p class="eyebrow eyebrow--line">
      Filmography  </p>
    <h2>
      A journey through stories and places
    </h2>
  </div>
  <a class="btn btn--ghost">
    View all films →
  </a>
</div>

 <div className="grid">
  {films.map((film) => (
    <FilmCard
      key={film.title}
      title={film.title}
      year={film.year}
      genre={film.genre}
      description={film.description}
    />
  ))}
</div>
</section>

 <aside className="aside">
      <section className="card" id="about" aria-labelledby="about-h">
        <h2 id="about-h"><span className="dash"></span>About Amina</h2>
        <div id="bio">
          <p>Amina Adebayo is a fictional filmmaker from the United Kingdom. Since 2011 she has directed six short films, and most of them are documentaries about memory, migration and the places people leave behind.</p>
          <p>Her one drama, Lost Harbour, was co-directed with Elian Jensen. Two of her documentaries, After City and After Harbour, won at festivals.</p>
        </div>

        <ul className="facts" id="facts">
          <li>United Kingdom</li>
          <li>6 films (2011–2023)</li>
          <li>Documentary &amp; Drama</li>
        </ul>
        
        <h3>Key themes</h3>
        <div className="chips" id="themes">
          <span className="chip">Memory</span>
          <span className="chip">Power</span>
          <span className="chip">Place</span>
          <span className="chip">Migration</span>
          <span className="chip">Belonging</span>
          <span className="chip">Play</span>
        </div>
      </section>
      <div className="quote"><span aria-hidden="true">“</span><p>Stories that stay with you.</p></div>
    </aside>

    </main>
    <Dialog/>
    <Footer />
    </>
  );
}

export default App;