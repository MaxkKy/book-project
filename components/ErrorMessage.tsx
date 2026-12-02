"use client"; // Error boundaries must be Client Components
import { ERROR_MESSAGES } from "@/constants/errorMessages";
import { AppError } from "@/lib/error/AppError";
import { useEffect } from "react";

interface ErrorMessageProps {
  error: unknown;
  retry: () => void;
}
export default function ErrorMessage({ error, retry }: ErrorMessageProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  const message = AppError.isAppError(error)
    ? ERROR_MESSAGES[error.code]
    : error instanceof Error
      ? error.message
      : "เกิดข้อผิดพลาด";
  return (
    <div role="alert" className="flex flex-col items-center justify-center gap-4 p-8 rounded-2xl bg-red-50 border border-red-200 max-w-sm mx-auto mt-10">
      <h2 className="text-base font-semibold text-red-600 text-center">{message}</h2>
      <button
        onClick={() => retry()}
        className="px-5 py-2 text-sm font-semibold text-white bg-red-500 rounded-xl hover:bg-red-600 active:scale-95 transition-all"
      >
        ลองอีกครั้ง
      </button>
    </div>
);
}
