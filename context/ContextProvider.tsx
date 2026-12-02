"use client"
import { apiClinet } from "@/services/api/apiClient";
import { createContext, useContext, useEffect, useState } from "react";

type userContextType = {
  role: string;
  authenticated: boolean;
  loading:boolean
  refetch:() => Promise<void>
};
const userContext = createContext<userContextType | null>(null);
export default function ContextProvider({ children }: any) {
  const [role, setrole] = useState<string>("");
  const [authenticated, setauthenticated] = useState(false);
  const [loading,setloading] = useState(true)
  async function fetchRole() {
    try {
      const res = await apiClinet.get("/api/user/role");
      setrole(res.data.role);
      setauthenticated(res.data.authenticated);
    } catch {
      setrole("");
      setauthenticated(false);
    } finally {
      setloading(false)
    }
  }
  useEffect(() => {
    fetchRole();
  },[]);
  return (
    <userContext.Provider value={{ role, authenticated,loading,refetch: fetchRole }}>
      {children}
    </userContext.Provider>
  );
}
export function useUserContext() {
  const context = useContext(userContext);
  if (!context) {
    throw new Error("ไม่มี useUserContext");
  }
  return context;
}
