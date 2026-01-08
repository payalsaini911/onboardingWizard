import React, { useEffect, useState } from "react";
import Cropper from "react-easy-crop";

const DRAFT_KEY = "institution_onboarding_step3";

const MediaUpload = ({ onBack, onSubmit }) => {
  const [photos, setPhotos] = useState([]);
  const [video, setVideo] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isCompressing, setIsCompressing] = useState(false);

  // Load draft
  useEffect(() => {
    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      const parsed = JSON.parse(draft);
      setPhotos(parsed.photos || []);
      setVideo(parsed.video || null);
    }
  }, []);

  // Save draft
  useEffect(() => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ photos, video })
    );
  }, [photos, video]);

  // Photo upload
  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);

    const previews = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...previews]);
  };
  

  // Video upload (single)
  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideo({
        file,
        preview: URL.createObjectURL(file),
      });
    }
  };

  // Remove photo
  const removePhoto = (index) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  // Compression simulation
  const simulateCompression = () => {
    setIsCompressing(true);
    setProgress(0);

    let value = 0;
    const interval = setInterval(() => {
      value += 10;
      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);
        setIsCompressing(false);
      }
    }, 300);
  };

  const handleSubmit = () => {
    localStorage.removeItem(DRAFT_KEY);
    onSubmit({
      photos,
      video,
    });
  };

  return (
    <div className="step-form">
      <h2>Media Upload</h2>

      {/* Photos */}
      <h4>Upload Photos</h4>
      <input type="file" accept="image/*" multiple onChange={handlePhotoUpload} />

      <div className="media-grid">
        {photos.map((img, index) => (
          <div key={index} className="media-card">
            <img src={img.preview} alt="preview" />
            <button onClick={() => removePhoto(index)}>Remove</button>
          </div>
        ))}
      </div>

      {/* Video */}
      <h4>Upload Video</h4>
      <input type="file" accept="video/*" onChange={handleVideoUpload} />

      {video && (
        <video width="300" controls>
          <source src={video.preview} />
        </video>
      )}

      {/* Compression */}
      <h4>Compression</h4>
      <button onClick={simulateCompression} disabled={isCompressing}>
        {isCompressing ? "Compressing..." : "Compress Media"}
      </button>

      {isCompressing && (
        <div className="progress-bar">
          <div style={{ width: `${progress}%` }}></div>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={onBack}>Back</button>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
};

export default MediaUpload;
