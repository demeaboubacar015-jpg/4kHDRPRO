import { exec } from "child_process";

export default async function handler(req, res) {
  // Commande pour lancer le script Python IA
  const cmd = `python ai/inference_realesrgan_video.py`;

  exec(cmd, (error) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    // Une fois terminé, la vidéo exportée est dans /exports/output.mp4
    res.json({ success: true, file: "exports/output.mp4" });
  });
}
