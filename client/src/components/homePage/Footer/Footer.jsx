import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-logo">
        <h2>PlaceX</h2>
        <p>Your Career Starts Here.</p>
      </div>

      <div className="footer-links">
        <a href="#">Home</a>
        <a href="#">Jobs</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

      <div className="footer-copy">
        <p>© 2026 PlaceX. All Rights Reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;