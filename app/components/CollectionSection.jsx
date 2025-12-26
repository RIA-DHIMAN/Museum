export default function CollectionSection() {
  return (
    <section className="collection-section">
      <div className="collection-container">
        <div className="collection-left">
          <span className="collection-eyebrow">PREVIEW THE COLLECTION OF</span>

          <h1 className="collection-title">
            <em>the</em> LOUISE <br />
            STEINMAN <br />
            VON HESS <br />
            FOUNDATION
          </h1>

          <p className="collection-desc">
            The well-researched collection represents American Colonial life from 1700 to 1750.
          </p>

          <a href="#" className="collection-btn">
            PREVIEW COLLECTION <span>→</span>
          </a>
        </div>

        <div className="collection-right">
          <ul className="collection-list">
            {[
              "ALL ITEMS",
              "FINE ART",
              "CABINET WORK",
              "SEATING",
              "CERAMICS",
              "GLASS",
              "METALWORK",
              "TEXTILES",
              "PUBLISHED WORKS",
              "EPHEMERA",
            ].map((item, i) => (
              <li key={i}>
                <span>{String(i + 1).padStart(2, "0")}</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
