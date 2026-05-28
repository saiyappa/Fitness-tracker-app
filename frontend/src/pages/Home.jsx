import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>FitTrack 💪</h2>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-btn">Get Started</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="home-container">

        {/* LEFT */}
        <div className="home-left">
          <h1>Transform Your Body</h1>

          <p>
            Track workouts, monitor progress, and achieve your fitness goals
            with ease.
          </p>

          <div className="buttons">
            <Link to="/register">
              <button className="btn primary">Start Now</button>
            </Link>

            <Link to="/login">
              <button className="btn secondary">Login</button>
            </Link>
          </div>
        </div>

        {/* RIGHT */}
        <div className="home-right">
          <img
            src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1"
            alt="fitness"
          />
        </div>

      </div>

      {/* FEATURES SECTION */}
      <div className="features">

        <h2>Why Choose FitTrack?</h2>

        <div className="feature-cards">

          <div className="card">
            <img src="https://img.icons8.com/color/96/dumbbell.png" />
            <h3>Workout Tracking</h3>
            <p>Track your daily exercises and stay consistent.</p>
          </div>

          <div className="card">
            <img src="https://img.icons8.com/color/96/combo-chart.png" />
            <h3>Progress Analytics</h3>
            <p>Visualize your fitness journey with graphs.</p>
          </div>

          <div className="card">
            <img src="https://img.icons8.com/color/96/meal.png" />
            <h3>Nutrition Guide</h3>
            <p>Maintain a balanced diet with smart suggestions.</p>
          </div>

        </div>
      </div>

      {/* EXTRA IMAGES SECTION */}
      <div className="extra-section">
        <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b" />
        <img src="https://images.unsplash.com/photo-1599058917212-d750089bc07e" />
      </div>

    </div>
  );
}

export default Home;