import { apiClinet } from "@/services/api/apiClient";
import { useApiError } from "../useApiError";
import { useState } from "react";
type CategoryType = {
  id: number;
  name: string;
};
export default function useCategoryForm(onComplete: () => void) {
  const [category, setcategory] = useState("");
  const { handleError } = useApiError();
  const [GetCategory, setGetCategory] = useState<CategoryType[]>([]);
  const [selectAdd, setselectAdd] = useState(false);
  const [saving, setsaving] = useState(false);

  //... Cancel Add Category
  function CancelClick() {
    setselectAdd(false);
  }

  //... GET category form Api ...//
  async function fetchCategory() {
    try {
      const res = await apiClinet.get("/category");
      setGetCategory(res.data);
    } catch (err) {
      handleError(err);
    }
  }

  //... Delete Category ...//
  async function onDelete(typeId: number) {
    if (!confirm("Delete this attraction? This cannot be undone")) return;
    try {
      await apiClinet.delete(`/category/${typeId}`);
      setGetCategory((prev) => prev.filter((p) => p.id !== typeId));
    } catch (err) {
      handleError(err);
    }
  }

  //... Add new Category ...//
  async function onCategory(e: React.FormEvent) {
    e.preventDefault();
    setsaving(true);
    try {
      const res = await apiClinet.post("/category", { name: category });
      onComplete();
      setGetCategory((prev) => [...prev, res.data]);
      fetchCategory();
    } catch (err) {
      handleError(err);
    } finally {
      setsaving(false);
    }
  }

  return {
    GetCategory,
    fetchCategory,
    CancelClick,
    onCategory,
    category,
    setcategory,
    onDelete,
    selectAdd,
    setselectAdd,
    saving,
    setsaving,
  };
}
