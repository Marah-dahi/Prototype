import "./Dialog.css";

function Dialog() {
  return (
    <dialog open className="dialog">
        <button
        className="x"
        type="button"
        aria-label="Close"
      >
        ×
      </button>


      <div className="d">

        <div className="dialog-poster">
        </div>


        <div className="d__body">

          <h3>
            Film title
          </h3>


          <p className="meta">
            Year · Duration
          </p>

          <p>
            Synopsis text...
          </p>


          <h4>
            Themes
          </h4>

          <div className="chips">
          </div>


          <h4>
            Awards
          </h4>

          <p className="small">
            Awards information
          </p>


          <div className="bar">

            <button className="btn">
              ← Previous
            </button>


            <button className="btn">
              Next →
            </button>

          </div>


        </div>

      </div>

    </dialog>
  );
}

export default Dialog;