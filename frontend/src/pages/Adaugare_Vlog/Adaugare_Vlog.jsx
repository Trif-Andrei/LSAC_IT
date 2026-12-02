import "./Adaugare_Vlog.css"
import turtleImage from "../../assets/turttle.png"
import shadowImage from "../../assets/mirror.png"
import selfieStickImage from "../../assets/selfiestick.png"
import { useState } from "react"

export default function Adaugare_Vlog() {
  const [videoName, setVideoName] = useState("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState("")

  return (
    <div className="page-background">
            <img src={turtleImage} className="turtle" />
            <img src={shadowImage} className="shadow" />
            <img src={selfieStickImage} className="selfie-stick" />

    <div className="vlog-modal-backdrop">
      <div className="vlog-modal-card">
        <div className="vlog-form-layout">
          <div className="vlog-upload-box">
            <span className="vlog-upload-pill">
              <span className="vlog-clip-icon">📎</span>
              <span>Upload video</span>
            </span>
          </div>

          <div className="vlog-fields-col">
            <div className="vlog-field">
              <label className="vlog-label">Video name:</label>
              <input
                type="text"
                className="vlog-text-box"
                value={videoName}
                onChange={(e) => setVideoName(e.target.value)}
              />
            </div>

            <div className="vlog-field">
              <label className="vlog-label">Description:</label>
              <input
                type="text"
                className="vlog-text-box"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="vlog-field">
              <label className="vlog-label">Tags:</label>
              <input
                type="text"
                className="vlog-text-box"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>

            <button type="button" className="vlog-submit-btn">
              Post vlog
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}