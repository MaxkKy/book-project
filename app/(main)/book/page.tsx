import Book from "@/components/book/page";
import ProtectRoute from "@/context/ProtectProvider";
import { CheckRole } from "@/utils/typeSchema";

export default function page() {
  return (
    <ProtectRoute allowRole={[CheckRole.Admin, CheckRole.Product]}>
      <Book />
    </ProtectRoute>
  );
}
