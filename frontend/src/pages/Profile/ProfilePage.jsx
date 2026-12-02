import "./ProfilePage.css"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useState } from "react"

const initialVlogs = [
  { id: 1, title: "Orez Cu Lapte", views: 12 },
  { id: 2, title: "Mi a dat de ma julit", views: 12 },
  { id: 3, title: "Cati cai poti inhama maxim la o caruta", views: 12 },
  { id: 4, title: "TITLUTITLUTITLUTITLU", views: 12 },
  { id: 5, title: "TITLUTITLUTITLUTITLU", views: 12 },
  { id: 6, title: "TITLUTITLUTITLUTITLU", views: 12 }
]

export default function ProfilePage() {
  const [vlogs] = useState(initialVlogs)

  return (

    <div className="page-background">
        <img src={turtleImage} className="turtle" />
        <img src={shadowImage} className="shadow" />
        <img src={selfieStickImage} className="selfie-stick" />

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
              <div className="thumbnail">
                <span className="play-icon">▷</span>
              </div>

              <div className="vlog-footer">
                <div className="vlog-details">
                  <p className="vlog-title">{vlog.title}</p>
                  <span className="vlog-views">▶ {vlog.views}</span>
                </div>
                <button type="button" className="more-btn">
                  ⋮
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  )
}