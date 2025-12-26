
export default function HistorySection() {
  return (
   <section className="history-section">
  <div className="history-container">

    {/* LEFT CONTENT */}
    <div className="history-content">
      <span className="history-eyebrow">MANSION HISTORY</span>

      <h2 className="history-title">
        300 YEARS <em>of</em><br />
        HISTORY
      </h2>

      <p className="history-desc">
        Largely unaltered from its original construction, Wright’s Ferry Mansion
        was acquired in 1973 by Richard C. and Louise Steinman von Hess, both of
        whom demonstrated life-long commitments to historic preservation and
        art connoisseurship. Together, they began a long and thoughtful
        restoration of this unique example of Pennsylvania Colonial architecture.
      </p>

      <a href="#" className="history-btn">
        MANSION HISTORY <span>→</span>
      </a>
    </div>

    {/* RIGHT IMAGE */}
    <div className="history-image">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
        alt="Historic Mansion"
      />
    </div>

  </div>
</section>

  );
}
