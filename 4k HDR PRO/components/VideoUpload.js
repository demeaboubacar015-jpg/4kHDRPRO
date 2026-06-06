import { useState } from "react";

export default function VideoUpload() {
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("video", file);

    await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    alert("Vidéo uploadée !");
  };

  return (
    <div>
      <input type="file" accept="video/*" onChange={handleChange} />
      <button onClick={handleSubmit}>Uploader</button>
    </div>
  );
}
