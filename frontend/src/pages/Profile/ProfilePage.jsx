import "./ProfilePage.css";
import like from "./../../assets/turtle-like.png"
import turtleImage from "../../assets/turttle.png";
import shadowImage from "../../assets/mirror.png";
import selfieStickImage from "../../assets/selfiestick.png";
import { useState } from "react";

const initialVlogs = [
  {
    id: 1,
    title: "Orez Cu Lapte",
    description: "Reteta rapida de orez cu lapte",
    tags: ["Viral", "Vand golf 4", "Pregatar"],
    views: "500 views",
    timeAgo: "12h ago",
    turtles: 99,
  },
  {
    id: 2,
    title: "Mi a dat de ma julit",
    description: "adwadasdawdt",
    tags: ["Workshop", "IT"],
    views: "12 views",
    timeAgo: "2d ago",
    turtles: 14,
  },
  {
    id: 3,
    title: "Cati cai poti inhama maxim la o caruta",
    description: "Test practic",
    tags: ["IT", "Haolo Gucci"],
    views: "12 views",
    timeAgo: "3d ago",
    turtles: 27,
  },
  {
    id: 4,
    title: "TITLUTITLUTITLUTITLU",
    description: "adwadasdawdt",
    tags: ["Workshop"],
    views: "12 views",
    timeAgo: "5d ago",
    turtles: 8,
  },
  {
    id: 5,
    title: "TITLUTITLUTITLUTITLU",
    description: "adwadasdawdt",
    tags: ["IT"],
    views: "12 views",
    timeAgo: "1w ago",
    turtles: 5,
  },
  {
    id: 6,
    title: "TITLUTITLUTITLUTITLU",
    description: "adwadasdawdt",
    tags: ["2017"],
    views: "12 views",
    timeAgo: "2w ago",
    turtles: 3,
  },
];

export default function ProfilePage() {
  const [vlogs, setVlogs] = useState(initialVlogs);
  const [selectedVlog, setSelectedVlog] = useState(null);
  const [activeVlogId, setActiveVlogId] = useState(null);

  const activeVlog = vlogs.find((item) => item.id === activeVlogId) || null;

  const handleDeleteVlog = (id) => {
    setVlogs((prevVlogs) => prevVlogs.filter((vlog) => vlog.id !== id));
    if (selectedVlog?.id === id) {
      setSelectedVlog(null);
    }
    if (activeVlogId === id) {
      setActiveVlogId(null);
    }
  };

  const handleAddTurtle = (id) => {
    setVlogs((prevVlogs) =>
      prevVlogs.map((vlog) =>
        vlog.id === id ? { ...vlog, turtles: vlog.turtles + 1 } : vlog
      )
    );
  };

  return (
    <div className="page-background">
      <img src={turtleImage} alt="" className="turtle" />
      <img src={shadowImage} alt="" className="shadow" />
      <img src={selfieStickImage} alt="" className="selfie-stick" />

      <div className="profile-wrapper">
        <div className="profile-card">
          <div className="profile-header">
            <div className="avatar">
              <div className="avatar-inner" />
            </div>

            <div className="user-info">
              <p className="username">xXxL0rDm4k3rxXx</p>
              <div className="user-meta">
                <span className="subscribers">Subscribers : 678910123123</span>
                <button type="button" className="btn-dark">
                  Edit Profile
                </button>
              </div>
            </div>
          </div>

          <hr className="divider" />

          <div className="vlogs-toolbar">
            <button type="button" className="btn-dark">
              Create Post
            </button>
            <p className="section-title">My Vlogs</p>
            <button type="button" className="btn-dark">
              <span className="filter-icon">▼</span>
              Filters
            </button>
          </div>

          <div className="vlogs-grid">
            {vlogs.map((vlog) => (
              <div className="vlog-item" key={vlog.id}>
                <div
                  className="thumbnail"
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${vlog.title}`}
                  onClick={() => setActiveVlogId(vlog.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveVlogId(vlog.id);
                    }
                  }}
                >
                  <span className="play-icon">▷</span>
                </div>

                <div className="vlog-footer">
                  <div className="vlog-details">
                    <p className="vlog-title">{vlog.title}</p>
                    <span className="vlog-views">▶ {vlog.views}</span>
                  </div>
                  <button
                    type="button"
                    className="more-btn"
                    aria-label="Vlog options"
                    onClick={() => setSelectedVlog(vlog)}
                  >
                    ⋮
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedVlog && (
        <div
          className="vlog-modal-backdrop"
          onClick={() => setSelectedVlog(null)}
        >
          <div
            className="vlog-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="vlog-modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedVlog(null)}
            >
              ✕
            </button>

            <div className="vlog-modal-body">
              <div className="vlog-modal-preview">
                <span className="vlog-modal-play">▷</span>
              </div>

              <div className="vlog-modal-info">
                <div className="vlog-modal-field">
                  <span className="vlog-modal-label">Video name:</span>
                  <span className="vlog-modal-value">{selectedVlog.title}</span>
                </div>

                <div className="vlog-modal-field">
                  <span className="vlog-modal-label">Description:</span>
                  <span className="vlog-modal-value">
                    {selectedVlog.description}
                  </span>
                </div>

                <div className="vlog-modal-field">
                  <span className="vlog-modal-label">Tags:</span>
                  <span className="vlog-modal-value">
                    {selectedVlog.tags.length > 0
                      ? selectedVlog.tags.join(", ")
                      : "NONE"}
                  </span>
                </div>

                <button
                  type="button"
                  className="vlog-delete-btn"
                  onClick={() => handleDeleteVlog(selectedVlog.id)}
                >
                  Delete video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeVlog && (
        <div
          className="vlog-modal-backdrop"
          onClick={() => setActiveVlogId(null)}
        >
          <div
            className="vlog-watch-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="vlog-watch-close"
              aria-label="Close video popup"
              onClick={() => setActiveVlogId(null)}
            >
              ✕
            </button>

            <div className="vlog-watch-player">
              <span className="vlog-watch-play-icon">▷</span>
            </div>

            <div className="vlog-watch-header">
              <div>
                <h2 className="vlog-watch-title">{activeVlog.title}</h2>
                <div className="vlog-watch-meta">
                  <span>{activeVlog.views}</span>
                  <span>{activeVlog.timeAgo}</span>
                  <span className="vlog-watch-tags">
                    <span>Tags:</span>
                    {activeVlog.tags.map((tag) => (
                      <span className="vlog-tag-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="vlog-turtle-btn"
                aria-label="Add turtle reaction"
                onClick={() => handleAddTurtle(activeVlog.id)}
              >
                <img src={like} alt="" className="vlog-turtle-icon" />
                <span className="vlog-turtle-count">{activeVlog.turtles}</span>
              </button>
            </div>

            <p className="vlog-watch-description">{activeVlog.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}