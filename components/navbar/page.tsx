"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiClinet } from "../../services/api/apiClient";
import { useApiError } from "../../hooks/useApiError";
import { useRouter } from "next/navigation";
import { CheckRole } from "@/utils/typeSchema";
import { useUserContext } from "@/context/ContextProvider";
type useTypeUser = {
  username: string;
};
export default function Navbar() {
  const { handleError } = useApiError();
  const [user, setUser] = useState<useTypeUser | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  async function onLogOut() {
    try {
      await apiClinet.post(`/logout`);
      router.push(`/login`);
    } catch (err) {
      handleError(err);
    }
  }
  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await apiClinet.get(`/user`);
        setUser(res.data);
      } catch (err) {
        handleError(err);
      }
    }
    fetchUser();
  }, []);
  const { role } = useUserContext();
  const menuMain = [
    CheckRole.Admin,
    CheckRole.Product,
    CheckRole.HumanResource,
    CheckRole.StockManage,
    CheckRole.User,
  ].includes(role);
  const menuUpdateQueue = [CheckRole.Admin, CheckRole.Product].includes(role);
  const menuBook = [CheckRole.Admin, CheckRole.Product].includes(role);
  const menuRole = [CheckRole.Admin, CheckRole.HumanResource].includes(role);

  const navLinks = menuMain ? (
    <>
      <Link
        href="/"
        className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
        onClick={() => setMobileOpen(false)}
      >
        หน้าหลัก
      </Link>
      <Link
        href="/history"
        className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
        onClick={() => setMobileOpen(false)}
      >
        ประวัติการสั่งซื้อ
      </Link>
      {menuBook && (
        <Link
          href="/book"
          className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
          onClick={() => setMobileOpen(false)}
        >
          เพิ่มหนังสือ
        </Link>
      )}
      {menuRole && (
        <Link
          href="/manageRole"
          className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
          onClick={() => setMobileOpen(false)}
        >
          จัดการบทบาท
        </Link>
      )}
      {menuUpdateQueue && (
        <Link
          href="/updateQueue"
          className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
          onClick={() => setMobileOpen(false)}
        >
          จัดการออเดอร์
        </Link>
      )}
      <button
        onClick={() => {
          setMobileOpen(false);
          onLogOut();
        }}
        className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
      >
        ออกจากระบบ
      </button>
    </>
  ) : null;

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
        <Link
          href="/"
          className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
        >
          {user?.username}
        </Link>

        {/* Desktop nav */}
        {menuMain && (
          <ul className="hidden items-center gap-1 md:flex">
            <li>
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
              >
                หน้าหลัก
              </Link>
              <Link
                href="/history"
                className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                ประวัติการสั่งซื้อ
              </Link>
            </li>
            {menuBook && (
              <li>
                <Link
                  href="/book"
                  className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
                >
                  เพิ่มหนังสือ
                </Link>
              </li>
            )}
            {menuRole && (
              <li>
                <Link
                  href="/manageRole"
                  className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
                >
                  จัดการบทบาท
                </Link>
              </li>
            )}
            {menuUpdateQueue && (
              <li>
                <Link
                  href="/updateQueue"
                  className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all"
                >
                  จัดการออเดอร์
                </Link>
              </li>
            )}
            <li>
              <button
                onClick={onLogOut}
                className="ml-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
              >
                ออกจากระบบ
              </button>
            </li>
          </ul>
        )}

        {/* Mobile hamburger button */}
        {menuMain && (
          <button
            className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors md:hidden"
            aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="6" x2="17" y2="6" />
                <line x1="3" y1="10" x2="17" y2="10" />
                <line x1="3" y1="14" x2="17" y2="14" />
              </svg>
            )}
          </button>
        )}
      </div>

      {/* Mobile dropdown menu */}
      {menuMain && mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 pt-2 flex flex-col gap-1 md:hidden motion-safe:animate-nav-slide-in">
          {navLinks}
        </div>
      )}
    </nav>
  );
}
