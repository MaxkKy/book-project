"use client";
import { getImage } from "@/middleware/image/getImageUrl";
import PostSkeleton from "../skeletonLoading";
import useHistoryForm from "@/hooks/็History/useHistoryForm";
import { StatusBook, StatusOrder } from "@/utils/typeSchema";

const orderStatusStyle: Record<string, string> = {
  Receive: "bg-blue-50 text-blue-700 border-blue-200",
  Inprogress: "bg-amber-50 text-amber-700 border-amber-200",
  Outofstock: "bg-red-50 text-red-700 border-red-200",
};

export default function History() {
  const { loading, order, onDelete } = useHistoryForm();

  if (loading)
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <PostSkeleton />
      </div>
    );

  return (
    <div className="p-6 max-w-3xl mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-lg font-semibold text-gray-800">ประวัติการสั่งซื้อ</h1>
        {order.length > 0 && (
          <span className="text-xs font-medium text-gray-400">
            {order.length} รายการ
          </span>
        )}
      </div>

      {order.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gray-400"
              aria-hidden="true"
            >
              <path
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="9"
                y="3"
                width="6"
                height="4"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 12h6M9 16h4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="text-center space-y-1.5">
            <p className="text-base font-semibold text-gray-800">
              ยังไม่มีประวัติการสั่งซื้อ
            </p>
            <p className="text-sm text-gray-500 max-w-xs">
              หนังสือที่คุณสั่งซื้อจะปรากฏที่นี่
            </p>
          </div>
        </div>
      )}

      {order.map((item) => {
        const statusBadgeCls =
          orderStatusStyle[item.status] ??
          "bg-gray-50 text-gray-700 border-gray-200";
        const statusLabel = StatusOrder.find(
          (s) => s.value === item.status
        )?.label;
        const date = new Date(item.updatedAt).toLocaleDateString("th-TH", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
        const total = item.order.reduce(
          (sum, b) => sum + Number(b.book.price) * b.quantity,
          0
        );

        return (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
          >
            {/* Card header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-gray-50/60">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-gray-500">
                  ออเดอร์ #{item.id}
                </span>
                <span className="text-gray-300">·</span>
                <span className="text-xs text-gray-400">{date}</span>
              </div>
              {statusLabel && (
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusBadgeCls}`}
                >
                  {statusLabel}
                </span>
              )}
            </div>

            {/* Book list */}
            <div className="p-5 flex flex-col gap-4">
              {item.order.map((buy, idx) => (
                <div key={buy.book.id}>
                  {idx > 0 && (
                    <div className="border-t border-gray-100 mb-4" />
                  )}
                  <div className="flex gap-3">
                    <img
                      src={getImage(buy.book.image)}
                      alt={buy.book.name}
                      loading="lazy"
                      className="w-20 h-28 object-cover rounded-lg border border-gray-200 bg-gray-100 flex-shrink-0"
                    />
                    <div className="flex flex-col gap-1.5 pt-0.5 flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 leading-snug line-clamp-2">
                        {buy.book.name}
                      </p>
                      {buy.book.status === "FREE" ? (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium w-fit">
                          {StatusBook.find((s) => s.value === buy.book.status)
                            ?.label ?? "ฟรี"}
                        </span>
                      ) : (
                        <span className="text-sm font-semibold text-blue-800">
                          ฿
                          {Number(buy.book.price).toLocaleString("th-TH", {
                            maximumFractionDigits: 2,
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      )}
                      <p className="text-xs text-gray-500">
                        จำนวน {buy.quantity} เล่ม
                      </p>
                      {buy.book.books.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {buy.book.books.map((c) => (
                            <span
                              key={c.id}
                              className="text-xs border border-blue-200 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium"
                            >
                              {c.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Card footer */}
            <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-gray-100 bg-gray-50/60">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs text-gray-500 shrink-0">
                  สั่งโดย{" "}
                  <span className="font-medium text-gray-700">
                    {item.user.username}
                  </span>
                </span>
                {total > 0 && (
                  <>
                    <span className="text-gray-300 shrink-0">·</span>
                    <span className="text-sm font-semibold text-blue-800 shrink-0">
                      รวม ฿
                      {total.toLocaleString("th-TH", {
                        maximumFractionDigits: 2,
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </>
                )}
              </div>
              <button
                onClick={() => onDelete(item.id)}
                className="shrink-0 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-medium hover:bg-red-50 transition-colors"
              >
                ยกเลิกคำสั่งซื้อ
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
