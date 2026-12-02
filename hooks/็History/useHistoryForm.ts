import { apiClinet } from "@/services/api/apiClient";
import { useEffect, useState } from "react";
import { useApiError } from "../useApiError";

type orderType = {
  id: number;
  status: string;
  updatedAt: string;
  user: {
    username: string;
  };
  order: {
    quantity: number;
    book: {
      id: number;
      image: string;
      name: string;
      price: number;
      status: string;
      books: { id: number; name: string }[];
    };
  }[];
};

export default function useHistoryForm() {
  const [order, setorder] = useState<orderType[]>([]);
  const { handleError } = useApiError();
  const [loading, setloading] = useState(true);

  async function fetchOrder() {
    try {
      const res = await apiClinet.get(`/history`);
      setorder(res.data);
    } catch (err) {
      handleError(err);
    } finally {
      setloading(false);
    }
  }
  async function onDelete(orderId: number) {
    if (!confirm("Delete this User.Are You Confirm ?")) return;
    try {
      await apiClinet.delete(`/order/${orderId}`);
      setorder((prev) => prev.filter((o) => o.id !== orderId));
    } catch (err) {
      handleError(err);
    }
  }

  useEffect(() => {
    fetchOrder();
  }, []);

  return { loading, order, onDelete };
}
