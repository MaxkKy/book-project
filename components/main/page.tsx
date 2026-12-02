"use client";
import useBuyForm from "@/hooks/BuyProduct/useBuyForm";
import { getImage } from "@/middleware/image/getImageUrl";
import { NumericFormat } from "react-number-format";
import { StatusBook, CheckRole } from "@/utils/typeSchema";
import { useUserContext } from "@/context/ContextProvider";
import Link from "next/link";
import PostSkeleton from "../skeletonLoading";
export default function Main() {
  const {
    onSubmit,
    saving,
    menus,
    setquantity,
    pick,
    quantities,
    setPick,
    error,
    loading,
    message,
  } = useBuyForm();
  const { role } = useUserContext();
  const canAddBook = [CheckRole.Admin, CheckRole.Product].includes(role);
  if (loading)
    return (
      <div>
        <PostSkeleton />
      </div>
    );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6 flex items-center gap-3">
        <h1 className="text-xl font-bold text-gray-900">รายการหนังสือ</h1>
        {pick.length > 0 && (
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-600 text-white">
            เลือก {pick.length} รายการ
          </span>
        )}
      </div>
      {error && (
        <p
          role="alert"
          className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-700 motion-safe:animate-alert-in"
        >
          {error}
        </p>
      )}
      <form
        onSubmit={onSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
      >
        {menus.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 gap-5">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                className="text-blue-400"
                aria-hidden="true"
              >
                <path
                  d="M4 19.5A2.5 2.5 0 016.5 17H20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="text-center space-y-1.5">
              <p className="text-base font-semibold text-gray-800">
                ยังไม่มีหนังสือในระบบ
              </p>
              <p className="text-sm text-gray-500 max-w-xs">
                {canAddBook
                  ? "เริ่มต้นโดยการเพิ่มหนังสือเล่มแรก"
                  : "หนังสือจะปรากฏที่นี่เมื่อผู้ดูแลระบบเพิ่มเข้ามา"}
              </p>
            </div>
            {canAddBook && (
              <Link
                href="/book"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                เพิ่มหนังสือ
              </Link>
            )}
          </div>
        )}
        {menus.map((m) => {
          const isSelected = pick.includes(m.id);
          return (
            <div
              key={m.id}
              className={`flex flex-col rounded-2xl border transition-[border-color,background-color,box-shadow] duration-150 ease-out overflow-hidden ${
                isSelected
                  ? "border-blue-500 bg-blue-50 shadow-md ring-1 ring-blue-100"
                  : "border-gray-200 bg-white hover:border-blue-200 shadow-sm"
              }`}
            >
              <div className="flex flex-col flex-1">
                <div
                  className="relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  onClick={() =>
                    setPick((c) =>
                      c.includes(m.id)
                        ? c.filter((id) => id !== m.id)
                        : [...c, m.id],
                    )
                  }
                  role="checkbox"
                  aria-checked={isSelected}
                  aria-label={m.name}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      setPick((p) =>
                        p.includes(m.id)
                          ? p.filter((id) => id !== m.id)
                          : [...p, m.id],
                      );
                    }
                  }}
                >
                  <img
                    src={getImage(m.image)}
                    alt={m.name}
                    loading="lazy"
                    className="w-full h-44 object-cover bg-gray-100"
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-blue-600/10 flex items-start justify-end p-2 motion-safe:animate-fade-in">
                      <span className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shadow-sm">
                        <svg
                          width="10"
                          height="8"
                          viewBox="0 0 10 8"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M1 4L3.5 6.5L9 1"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-3 space-y-1.5 flex-1">
                  <div className="flex items-center gap-1 flex-wrap">
                    {m.books.map((c) => (
                      <span
                        key={c.id}
                        className="text-xs px-2 py-0.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 font-medium"
                      >
                        {c.name}
                      </span>
                    ))}
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        m.status === "FREE"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {StatusBook.find((s) => s.value === m.status)?.label ??
                        m.status}
                    </span>
                  </div>

                  <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 leading-snug">
                    {m.name}
                  </h3>

                  <p className="text-xs text-gray-500">
                    คงเหลือ{" "}
                    <span className="font-medium text-gray-700">{m.stock}</span>{" "}
                    เล่ม
                  </p>

                  <p className="text-sm font-bold text-blue-800">
                    ฿
                    {Number(m.price).toLocaleString("th-TH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-stretch gap-2 p-3 pt-0">
                {isSelected && (
                  <div className="flex items-center gap-2 motion-safe:animate-fade-in">
                    <NumericFormat
                      thousandsGroupStyle="thousand"
                      thousandSeparator=","
                      suffix=" เล่ม"
                      placeholder="จำนวน"
                      value={quantities[m.id] || 1}
                      onValueChange={(v) =>
                        setquantity({ ...quantities, [m.id]: v.floatValue })
                      }
                      className="w-full text-center border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-1.5 text-sm outline-none transition bg-white"
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <button
          type="submit"
          disabled={saving}
          className="col-span-full w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3 rounded-xl text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? "กำลังสั่งซื้อ..." : "สั่งซื้อ"}
        </button>
        {message && (
          <p
            role="status"
            className="col-span-full text-center text-sm font-medium text-green-700 py-2 motion-safe:animate-alert-in"
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
