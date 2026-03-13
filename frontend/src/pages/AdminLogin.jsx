import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { login } from "../services/auth.js";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(email, password);
    if (result.ok) {
      navigate("/admin/dashboard");
    } else {
      setError(result.message);
    }
  }

  return (
    <div className="page">
      <Header />
      <main className="content">
        <section className="panel auth-panel">
          <div className="panel-header">
            <h2>Admin access</h2>
            <p>Use the demo credentials to access the dashboard.</p>
          </div>
          <form className="form-grid" onSubmit={handleSubmit}>
            <label className="form-field">
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@philoxenia.gr"
                required
              />
            </label>
            <label className="form-field">
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="admin123"
                required
              />
            </label>
            <div className="form-actions">
              <button className="button primary" type="submit">
                Enter dashboard
              </button>
              {error && <span className="form-error">{error}</span>}
            </div>
          </form>
          <div className="auth-hint">
            <strong>Demo credentials</strong>
            <div>Email: admin@philoxenia.gr</div>
            <div>Password: admin123</div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
