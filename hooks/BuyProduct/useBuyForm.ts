import { apiClinet } from "@/services/api/apiClient";
import { useEffect, useState } from "react";
import { useApiError } from "../useApiError";
type bookType = {
  id: number;
  image: string;
  name: string;
  status: string;
  type: string;
  price: number;
  stock: string;
  books: {
    id: number;
    name:string
  }[];
};
export default function useBuyForm() {
  const [menus, setmenus] = useState<bookType[]>([]);
  const [quantities, setquantity] = useState<{
    [key: number]: number | undefined;
  }>({});
  const [pick, setPick] = useState<number[]>([]);
  const [saving, setsaving] = useState(false);
  const [error, seterror] = useState("");
  const { handleError } = useApiError();
  const [loading, setloading] = useState(true);
  const [message, setmessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setmessage("");
    }, 3000);
    return () => { 
      clearTimeout(timer)
    }
  }, [message]);

  function Complete() {
    setmessage("สั่งซื้อสำเร็จ");
  }
  
  //... GET book from Api ...//
  useEffect(() => {
    async function fetchBook() {
      try {
        const res = await apiClinet.get("/book");
        setmenus(res.data);
      } catch (err) {
        handleError(err);
      } finally {
        setloading(false);
      }
    }
    fetchBook();
  }, []);

  //... Buy Product ...//
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    //... Data form fontend keep in selectItem ...//
    const selectItem = menus
      .filter((menu) => pick.includes(menu.id))
      .map((menu) => ({
        bookId: Number(menu.id),
        quantity: Number(quantities[menu.id] || 1),
      }));
    if (selectItem.length === 0) {
      seterror("โปรดเลือกสินค้าก่อนสั่งซื้อ");
      return;
    }
    setsaving(true);
    seterror("");
    try {
      await apiClinet.post(`/order`, {
        order: selectItem,
      });
      Complete();
      setPick([]);
    } catch (err) {
      handleError(err);
    } finally {
      setsaving(false);
    }
  }
  return {
    loading,
    onSubmit,
    saving,
    menus,
    setquantity,
    pick,
    setPick,
    quantities,
    error,
    message,
  };
}
