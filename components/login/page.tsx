"use client";
import useAuthForm from "@/hooks/Auth/useAuthForm";
import Link from "next/link";
export default function Login() {
  const { formLogin, onChangeLogin, onSubmitLogin, saving, ObjectError } =
    useAuthForm();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm flex flex-col items-center gap-5">

        {/* App brand header */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-md">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-sm font-semibold text-gray-600 tracking-wide">ระบบจัดการหนังสือ</span>
        </div>

        <form
          onSubmit={onSubmitLogin}
          className="bg-white w-full rounded-2xl border border-gray-200 shadow-sm p-8 flex flex-col gap-4"
        >
          <h1 className="text-xl font-bold text-gray-900 text-center mb-2">
            เข้าสู่ระบบ
          </h1>
          <div>
            <label htmlFor="gmail" className="sr-only">อีเมล</label>
            <input
              type="email"
              name="gmail"
              id="gmail"
              value={formLogin.gmail}
              onChange={onChangeLogin}
              placeholder="โปรดกรอก Email"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-150"
            />
            {ObjectError.gmail && (
              <p className="text-xs text-red-600 font-medium mt-1">{ObjectError.gmail}</p>
            )}
          </div>
          <div>
            <label htmlFor="login-password" className="sr-only">รหัสผ่าน</label>
            <input
              type="password"
              id="login-password"
              name="password"
              value={formLogin.password}
              onChange={onChangeLogin}
              placeholder="โปรดกรอกรหัสผ่าน"
              autoComplete="current-password"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-150"
            />
            {ObjectError.password && (
              <p className="text-xs text-red-600 font-medium mt-1">{ObjectError.password}</p>
            )}
          </div>

          <Link
            href="/register"
            className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors self-start"
          >
            สมัครสมาชิก →
          </Link>

          <button
            disabled={saving}
            aria-busy={saving}
            className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 mt-1"
          >
            {saving ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>

      </div>
    </div>
  );
}
