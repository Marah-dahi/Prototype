import "./Navbar.css";

function Navbar(){
    return(
        <header className="nav" id="top">
            <a className="brand" href="#top">
                <span className="reel" > </span>
                <span>FilmMaker <br />
                Profile  </span>
            </a>
            <nav aria-label="Page sections">
                <a href="#top">  Home   </a>
                <a href="#films"> Filmography  </a>

            </nav>
        </header>
    );
}

export default Navbar;