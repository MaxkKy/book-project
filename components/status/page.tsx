"use client";

import useStatusForm from "@/hooks/UpdateStatus/useStatusForm";
import { getImage } from "@/middleware/image/getImageUrl";
import { StatusBook, StatusOrder } from "@/utils/typeSchema";
import PostSkeleton from "../skeletonLoading";
import { useState } from "react";

const orderStatusStyle: Record<string, string> = {
  Receive: "bg-blue-50 text-blue-700 border-blue-200",
  Inprogress: "bg-amber-50 text-amber-700 border-amber-200",
  Outofstock: "bg-red-50 text-red-700 border-red-200",
};

export default function StatusPage() {
  const { Status, message, onUpdate, loading, order, saving, setStatus, onDelete } =
    useStatusForm();
  const [lastSavedId, setLastSavedId] = useState<number | null>(null);

  if (loading)
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <PostSkeleton />
      </div>
    );

  async function handleUpdate(id: number) {
    setLastSavedId(id);
    await onUpdate(id);
  }

  return (
    <div className="p-6 max-w-3xl mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-lg font-semibold text-gray-800">จัดการออเดอร์</h1>
        {order.length > 0 && (
          <span className="text-xs font-medium text-gray-400">
            {order.length} ออเดอร์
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
              ยังไม่มีออเดอร์
            </p>
            <p className="text-sm text-gray-500 max-w-xs">
              ออเดอร์ใหม่จากลูกค้าจะปรากฏที่นี่โดยอัตโนมัติ
            </p>
          </div>
        </div>
      )}

      {order.map((item) => {
        const currentStatus = Status[item.id] ?? item.status;
        //...Check Cancel Type ...//
        const isCancel = currentStatus === "Cancel";
        const statusBadgeCls =
          orderStatusStyle[currentStatus] ??
          "bg-gray-50 text-gray-700 border-gray-200";

        //... print status by label ...//
        const statusLabel = StatusOrder.find(
          (s) => s.value === currentStatus
        )?.label;
        const date = new Date(item.createdAt).toLocaleDateString("th-TH", {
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
              {item.order.map((post, idx) => (
                <div key={post.book.id}>
                  {idx > 0 && (
                    <div className="border-t border-gray-100 mb-4" />
                  )}
                  <div className="flex gap-3">
                    <img
                      src={getImage(post.book.image)}
                      alt={post.book.name}
                      loading="lazy"
                      className="w-20 h-28 object-cover rounded-lg border border-gray-200 bg-gray-100 flex-shrink-0"
                    />
                    <div className="flex flex-col gap-1.5 pt-0.5 flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 leading-snug line-clamp-2">
                        {post.book.name}
                      </p>
                      {post.book.status === "FREE" ? (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium w-fit">
                          {StatusBook.find((s) => s.value === post.book.status)
                            ?.label}
                        </span>
                      ) : (
                        <span className="text-sm font-semibold text-blue-800">
                          ฿
                          {Number(post.book.price).toLocaleString("th-TH", {
                            maximumFractionDigits: 2,
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      )}
                      <p className="text-xs text-gray-500">
                        จำนวน {post.quantity} เล่ม
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Card footer */}
            <div className="border-t border-gray-100 bg-gray-50/60">
              {/* User + total */}
              <div className="flex items-center justify-between px-5 py-2.5">
                <span className="text-xs text-gray-500">
                  สั่งโดย{" "}
                  <span className="font-medium text-gray-700">
                    {item.user.username}
                  </span>
                </span>
                {total > 0 && (
                  <span className="text-sm font-semibold text-blue-800">
                    รวม ฿
                    {total.toLocaleString("th-TH", {
                      maximumFractionDigits: 2,
                      minimumFractionDigits: 2,
                    })}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between gap-2 px-5 pb-3">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {!isCancel &&
                    StatusOrder.find((s) => s.value === item.status)?.label && (
                      <>
                        <select
                          name="status"
                          aria-label="เปลี่ยนสถานะออเดอร์"
                          onChange={(e) =>
                            setStatus({ ...Status, [item.id]: e.target.value })
                          }
                          value={Status[item.id] ?? item.status}
                          className="text-sm border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200 min-w-0"
                        >
                          {StatusOrder.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        <button
                          disabled={saving === item.id}
                          onClick={() => handleUpdate(item.id)}
                          className="shrink-0 px-4 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          {saving === item.id ? "กำลังบันทึก..." : "บันทึก"}
                        </button>
                      </>
                    )}
                </div>
                <button
                  onClick={() => onDelete(item.id)}
                  className="shrink-0 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors"
                >
                  ลบ
                </button>
              </div>

              {/* Success message — shown only on the last saved card */}
              {message && lastSavedId === item.id && (
                <p
                  role="status"
                  className="text-xs text-green-700 font-medium px-5 pb-3"
                >
                  {message}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
