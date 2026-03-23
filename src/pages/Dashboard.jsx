import { Link } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <main className="dashboard">
      <div className="dashboard__inner">
        <h1>Engineering Study App</h1>
        <p className="text-muted dashboard__subtitle">
          Learn with curated YouTube videos and get help from the AI assistant.
        </p>
        <div className="dashboard__cards">
          <Link to="/videos" className="dashboard__card">
            <h3>Video Library</h3>
            <p className="text-muted">
              Browse videos by subject: Maths, Physics, CS, Circuits, and more.
            </p>
          </Link>
          <Link to="/ai-chat" className="dashboard__card">
            <h3>AI Assistant</h3>
            <p className="text-muted">
              Ask questions, get explanations, and deepen your understanding.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
