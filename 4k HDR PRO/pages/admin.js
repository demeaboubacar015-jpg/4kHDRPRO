import VideoUpload from "../components/VideoUpload";
import AdminExport from "../components/AdminExport";
import { supabase } from "../lib/supabase";

export default function AdminPage() {
  const user = supabase.auth.getUser(); // récupère l’utilisateur connecté

  return (
    <div>
      <h1>Dashboard Admin</h1>
      <VideoUpload />
      <AdminExport user={user} />
    </div>
  );
}
