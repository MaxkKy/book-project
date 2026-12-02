import { apiClinet } from "@/services/api/apiClient";
import { useEffect, useState } from "react";
import { useApiError } from "../useApiError";
type OrderType = {
  id: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  user: {
    username: string;
  };
  order: {
    quantity: number;
    book: {
      id: number;
      name: string;
      price: string;
      image: string;
      status: string;
    };
  }[];
}[];
export default function useStatusForm() {
  const [message, setmessage] = useState("");
  const [order, setOrder] = useState<OrderType>([]);
  const { handleError } = useApiError();
  const [Status, setStatus] = useState<{ [postId: number]: string }>({});
  const [saving, setsaving] = useState<number | null>(null);
  const [loading, setloading] = useState(true);

  //... Get Order of Users form API ...//
  useEffect(() => {
    async function fetchStatus() {
      try {
        const res = await apiClinet.get("/order");
        setOrder(res.data);
      } catch (error) {
        handleError(error);
      } finally {
        setloading(false);
      }
    }
    fetchStatus();
  }, []);

  //... countdown timer message ...//
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setmessage("");
    }, 3000);
    return () => {
      clearTimeout(timer);
    };
  }, [message]);

  //... Update Status Book ...//
  async function onUpdate(postId: number) {
    setsaving(postId);
    try {
      const status = Status[postId];
      await apiClinet.patch(`/order/${postId}`, {
        status: status,
      });
      setOrder((prev) =>
        prev.map((o) => (o.id === postId ? { ...o, status } : o)),
      );
      setmessage("อัปเดตสถานะออเดอร์สำเร็จ");
    } catch (err) {
      handleError(err);
    } finally {
      setsaving(null);
    }
  }

  //... Delete Order ...//
  async function onDelete(orderId: number) {
    if (!confirm("Delete this User.Are You Confirm ?")) return;
    try {
      await apiClinet.delete(`/orders/${orderId}`);
      setOrder((prev) => prev.filter((o) => o.id !== orderId));
    } catch (err) {
      handleError(err);
    }
  }
  return {
    order,
    setStatus,
    Status,
    saving,
    onUpdate,
    message,
    loading,
    onDelete,
  };
}
