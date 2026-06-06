import { useState } from "react";

export default function AdminExport({ user }) {
  const [loading, setLoading] = useState(false);
  const [downloadLink, setDownloadLink] = useState(null);

  const handleExport = async () => {
    setLoading(true);
    const res = await fetch("/api/export", { method: "POST" });
    const data = await res.json();
    setLoading(false);

    if (data.success) {
      alert("Vidéo exportée en 4K HDR !");
      setDownloadLink("/" + data.file); // lien direct pour mobile
    } else {
      alert("Erreur : " + data.error);
    }
  };

  if (user?.role !== "admin") return null;

  return (
    <div>
      <button onClick={handleExport} disabled={loading}>
        {loading ? "Export en cours..." : "4K HDR Ultra Export"}
      </button>
      {downloadLink && (
        <div>
          <a href={downloadLink} download>
            📱 Télécharger sur mon téléphone
          </a>
        </div>
      )}
    </div>
  );
}
