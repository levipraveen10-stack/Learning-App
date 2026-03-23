import { useState } from 'react';
import { SUBJECTS, VIDEOS } from '../data/videos';
import './VideoLibrary.css';

function VideoCard({ video, subjectId }) {
  const embedUrl = `https://www.youtube.com/embed/${video.videoId}`;
  const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;

  return (
    <article className="video-card">
      <div className="video-card__embed">
        <iframe
          src={embedUrl}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="video-card__body">
        <h4 className="video-card__title">{video.title}</h4>
        <p className="video-card__channel text-muted">{video.channel}</p>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="video-card__link"
        >
          Watch on YouTube →
        </a>
      </div>
    </article>
  );
}

export default function VideoLibrary() {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0].id);

  const subject = SUBJECTS.find((s) => s.id === selectedSubject);
  const videos = VIDEOS[selectedSubject] || [];

  return (
    <main className="video-library">
      <div className="video-library__inner">
        <h1>Video Library</h1>
        <p className="text-muted video-library__subtitle">
          Curated YouTube videos for engineering students
        </p>

        <div className="video-library__subjects">
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`video-library__subject ${selectedSubject === s.id ? 'video-library__subject--active' : ''}`}
              onClick={() => setSelectedSubject(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <section className="video-library__content">
          <h2>{subject?.label}</h2>
          <p className="text-muted video-library__desc">{subject?.description}</p>
          <div className="video-library__grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} subjectId={selectedSubject} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
