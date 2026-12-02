import Main from "@/components/main/page";
import ProtectRoute from "@/context/ProtectProvider";
import { CheckRole } from "@/utils/typeSchema";

export default function page() {
  return (
    <ProtectRoute
      allowRole={[
        CheckRole.Admin,
        CheckRole.Product,
        CheckRole.StockManage,
        CheckRole.User,
        CheckRole.HumanResource
      ]}
    >
      <Main />
    </ProtectRoute>
  );
}
