import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

export default function NotFound() {
  return (
    <div className="page">
      <Header />
      <main className="content">
        <section className="panel">
          <div className="panel-header">
            <h2>Page not found</h2>
            <p>The page you are looking for does not exist.</p>
          </div>
          <Link className="button primary" to="/">
            Back to properties
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
