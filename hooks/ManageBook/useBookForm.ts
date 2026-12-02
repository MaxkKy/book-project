import { useEffect, useState } from "react";
import { useApiError } from "../useApiError";
import { apiClinet } from "@/services/api/apiClient";
import useCategoryForm from "./useCategoryForm";
type BookType = {
  name: string;
  price: number;
  status: string;
  stock: string;
};
export default function useBookForm() {
  const [form, setForm] = useState<BookType>({
    name: "",
    price: 0,
    status: "",
    stock: "",
  });
  const [ObjectError, setObjectError] = useState({
    image: "",
    name: "",
    type: "",
    status: "",
    stock: "",
  });
  const [image, setimage] = useState<File | null>(null);
  const [imagePreview, setimagePreview] = useState<string>("");
  const { handleError } = useApiError();
  const [uploadProgress, setuploadProgress] = useState<number | null>(null);
  const [message, setmessage] = useState("");
  const [loading, setloading] = useState(true);
  const [pick, setPick] = useState<number[]>([]);
  const {
    GetCategory,
    fetchCategory,
    CancelClick,
    category,
    onCategory,
    onDelete,
    setcategory,
    selectAdd,
    setselectAdd,
    saving,
    setsaving,
  } = useCategoryForm(Complete);

  //... Get on Select of Category show in font-end ...//
  const selectedCategoryName =  
    pick.length === 0 ? "เลือกประเภทหนังสือ" : (GetCategory.filter((c) => pick.includes(c.id)).map((p) => p.name).join(", "))

  //... OnClink of Button to new AddCategory ...//
  const onSelect = (id: number) => {
    setselectAdd(false);
    setPick((pick) =>
      pick.includes(id) ? pick.filter((v) => v !== id) : [...pick, id],
    );
  };

  const onAddType = () => {
    setselectAdd(true);
  };
  //... Clear Message after 5s and clear Form ...//
  useEffect(() => {
    const hashObjectError = Object.values(ObjectError).some((e) => e !== "");
    if (!message && !hashObjectError) return;
    const timer = setTimeout(() => {
      setmessage("");
      setObjectError({
        image: "",
        name: "",
        type: "",
        status: "",
        stock: "",
      });
    }, 4000);
    return () => {
      clearTimeout(timer);
    };
  }, [message, ObjectError]);

  //... Post Success ..//
  function Complete() {
    setmessage("Create สำเร็จ");
  }

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setimage(file);
      setimagePreview(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    fetchCategory().finally(() => setloading(false));
  }, []);

  function CancelImageClick() {
    setimage(null);
    setimagePreview("");
  }

  //... Check Error ...//
  function ValidateForm() {
    const newError = {
      image: "",
      name: "",
      type: "",
      status: "",
      stock: "",
    };
    if (!form.name) {
      newError.name = "โปรดกรอกชื่อหนังสือ";
    }
    if (!form.status) {
      newError.status = "โปรดกรอกสถานะหนังสือ";
    }
    if (!form.stock) {
      newError.stock = "โปรดกรอกจำนวนของสินค้า";
    }
    if (!pick.length) {
      newError.type = "โปรดกรอกประเภทหนังสือ";
    }
    if (!image) {
      newError.image = "กรุณาเลือกรูปภาพ";
    } else if (image.size > 1024 * 1024 * 2) {
      newError.image = "ไม่อนุญาติให้ Upload";
    }
    setObjectError(newError);
    return Object.values(newError).find((E) => E !== "");
  }

  //... Add Book ...//
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log(form)
    if (ValidateForm()) return;
    setsaving(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", String(form.price));
      formData.append("status", form.status);
      formData.append("stock", form.stock);
      pick.forEach((id) => formData.append("typeId", String(id)));
      if (image) {
        formData.append("image", image);
      }
      await apiClinet.post("/book", formData, {
        onUploadProgress: function (e) {
          if (e.total) {
            const percent = Math.round((e.loaded / e.total) * 100);
            setuploadProgress(percent);
          }
        },
      });
      Complete();
    } catch (err) {
      handleError(err);
    } finally {
      setsaving(false);
    }
  }
  return {
    form,
    onChange,
    onDelete,
    onSubmit,
    selectedCategoryName,
    GetCategory,
    onSelect,
    onAddType,
    category,
    setcategory,
    message,
    selectAdd,
    onCategory,
    saving,
    onFileChange,
    setForm,
    uploadProgress,
    imagePreview,
    ObjectError,
    CancelClick,
    CancelImageClick,
    image,
    loading,
    pick,
  };
}
