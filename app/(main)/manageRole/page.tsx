import ManageRole from "@/components/manageUser/page";
import ProtectRoute from "@/context/ProtectProvider";
import { CheckRole } from "@/utils/typeSchema";
export default function page() {
  return (
    <ProtectRoute allowRole={[CheckRole.Admin, CheckRole.HumanResource]}>
      <ManageRole />
    </ProtectRoute>
  );
}
