import { useState } from 'react';
import axios from 'axios';
import './FileUpload.css'; // optional external CSS file

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert('Please select a file first!');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
          setProgress(Math.round((e.loaded * 100) / e.total));
        },
      });

      setUploaded(res.data);
      alert('✅ File uploaded successfully!');
    } catch (err) {
      alert('❌ Error uploading file!');
    }
  };

  return (
    <div className="upload-container">
      <h2>📤 Upload Image</h2>

      <div className="upload-box">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={handleUpload}>Upload</button>

        {progress > 0 && (
          <div className="progress-section">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p>{progress}%</p>
          </div>
        )}

        {uploaded && (
          <div className="uploaded-section">
            <p>File: {uploaded.filename}</p>
            <img
              src={`http://localhost:5000${uploaded.path}`}
              alt="Uploaded"
              className="uploaded-image"
            />
          </div>
        )}
      </div>
    </div>
  );
}
