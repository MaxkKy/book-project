import StatusPage from "@/components/status/page";
import ProtectRoute from "@/context/ProtectProvider";
import { CheckRole } from "@/utils/typeSchema";

export default function page() {
  return (
    <ProtectRoute allowRole={[CheckRole.Admin, CheckRole.Product]}>
      <StatusPage />
    </ProtectRoute>
  );
}
