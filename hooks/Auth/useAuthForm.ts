import { apiClinet } from "@/services/api/apiClient";
import { useApiError } from "../useApiError";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserContext } from "@/context/ContextProvider";
import { AppError } from "@/lib/error/AppError";

export default function useAuthForm() {
  const [formLogin, setFormLogin] = useState({ gmail: "", password: "" });
  const [formRegister, setFormRegister] = useState({
    username: "",
    lastname: "",
    gmail: "",
    password: "",
  });
  const [ObjectError, setObjectError] = useState({
    username: "",
    lastname: "",
    gmail: "",
    password: "",
  });
  const [saving, setsaving] = useState(false);
  const { handleError } = useApiError();
  const router = useRouter();
  const { refetch } = useUserContext();

  useEffect(() => {
    const hashObjectError = Object.values(ObjectError).some((e) => e !== "");
    if (!hashObjectError) return;
    const timer = setTimeout(() => {
      setObjectError({ username: "", lastname: "", gmail: "", password: "" });
    }, 4000);
    return () => {
      clearTimeout(timer);
    };
  }, [ObjectError]);

  //... OnChange ...//
  const onChangeLogin = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormLogin({ ...formLogin, [e.target.name]: e.target.value });
  const onChangeRegister = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormRegister({ ...formRegister, [e.target.name]: e.target.value });

  //... Post Login of API ...//
  async function onSubmitLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!ValidateLoginForm()) return;
    setsaving(true);
    try {
      await apiClinet.post("/login", {
        gmail: formLogin.gmail,
        password: formLogin.password,
      });
      await refetch();
      router.push("/");
    } catch (err) {
      if (AppError.isAppError(err) && err.code === "INVALID_CREDENTIALS") {
        setObjectError({username: "", lastname: "", gmail: "", password: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" })
      } else {
        handleError(err);
      }
    } finally {
      setsaving(false);
    }
  }

  //... Post Register of API ...//
  async function onSubmitRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!ValidateRegisterForm()) return;
    setsaving(true);
    try {
      await apiClinet.post("/register", {
        username: formRegister.username,
        lastname: formRegister.lastname,
        gmail: formRegister.gmail,
        password: formRegister.password,
      });
      router.push("/login");
    } catch (err) {
      if (AppError.isAppError(err) && err.code === "DUPLICATE_NAME") {
        setObjectError({
          username: "",
          lastname: "",
          gmail: "อีเมลนี้ถูกใช้งานแล้ว",
          password: "",
        });
      } else {
        handleError(err);
      }
    } finally {
      setsaving(false);
    }
  }

  //... Check error Login ...//
  function ValidateLoginForm() {
    const newError = {
      username: "",
      lastname: "",
      gmail: "",
      password: "",
    };
    if (!formLogin.gmail) {
      newError.gmail = "โปรดกรอกอีเมล";
    }
    if (!formLogin.password) {
      newError.password = "โปรดกรอกรหัสผ่าน";
    }
    setObjectError(newError);
    return !Object.values(newError).find((e) => e !== "");
  }

  //... Check Error Register ...//
  function ValidateRegisterForm() {
    const newError = {
      username: "",
      lastname: "",
      gmail: "",
      password: "",
    };
    if (!formRegister.username) {
      newError.username = "โปรดกรอกชื่อ";
    }
    if (!formRegister.lastname) {
      newError.lastname = "โปรดกรอกนามสกุล";
    }
    if (!formRegister.gmail) {
      newError.gmail = "โปรดกรอกอีเมล";
    }
    if (!formRegister.password) {
      newError.password = "โปรดกรอกรหัสผ่าน";
    }
    setObjectError(newError);
    return !Object.values(newError).find((e) => e !== "");
  }
  return {
    onSubmitLogin,
    formLogin,
    onChangeLogin,
    saving,
    onChangeRegister,
    onSubmitRegister,
    formRegister,
    ObjectError,
  };
}
