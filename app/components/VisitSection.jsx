export default function VisitSection() {
  return (
    <section className="visit-exact">

      <div className="visit-layout">

        {/* LEFT IMAGE CARD */}
        <div className="visit-image">
          <img
            src="https://cdn.prod.website-files.com/6570e8a05181277af39c19d5/6579f1b9ba0432f41d1b3f50_Group%20207.jpg"
            alt="Visit Wright's Ferry Mansion"
          />

          <div className="visit-image-text">
            <span>SCHEDULE YOUR VISIT</span>

            <h2>
              WANT TO VISIT<br />
              WRIGHT’S FERRY<br />
              MANSION?
            </h2>

            <a href="#">
              HERE’S HOW <i>→</i>
            </a>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="visit-panel">

          <div className="panel-block">
            <label>ADDRESS</label>
            <p className="panel-big text-end">
              38 S 2nd St<br />
              P.O. Box 68<br />
              Columbia, PA 17512
            </p>
          </div>

          <div className="panel-block">
            <label>PHONE</label>
            <p className="panel-big text-end">
              +1 (717) 684–4325
            </p>
          </div>

          <div className="panel-block">
            <label>TOURS</label>
            <p className="panel-link">
              Schedule a Tour →
            </p>
          </div>

          {/* FOOTER */}
          <div className="panel-footer">
            <div className="row">
                <div className="col-md-6">
                    <div className="footer-cols">
              <ul>
                <li>Home</li>
                <li>About</li>
                <li>History</li>
                <li>Collection</li>
                <li>Tour Policies</li>
              </ul>
              <ul>
                <li>Virtual Tour</li>
                <li>Plan a Visit</li>
                <li>Book Shop</li>
                <li>Contact Us</li>
              </ul>
            </div>
                </div>
                <div className="col-md-6">
                    <div className="panel-copy">
              Copyright 2024 Louise Steinman von Hess Foundation.<br />
              All rights reserved. Website by <u>Bom Bom</u>
            </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
