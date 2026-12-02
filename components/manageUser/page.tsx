"use client";
import useManage from "@/hooks/ManageUser/useUserForm";
import { Role } from "@/utils/typeSchema";
import PostSkeleton from "../skeletonLoading";

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

export default function ManageRole() {
  const {
    handleFilter,
    search,
    setsearch,
    sort,
    setsort,
    form,
    onCancel,
    onChange,
    onSubmit,
    saving,
    role,
    setrole,
    onManage,
    ManageId,
    loading,
    user,
    onDelete,
  } = useManage();

  if (loading)
    return (
      <div>
        <PostSkeleton />
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-900">
            จัดการบทบาทผู้ใช้งาน
          </h1>
          {user.length > 0 && (
            <p className="mt-1 text-sm text-gray-500">{user.length} รายการ</p>
          )}
        </div>

        <form onSubmit={handleFilter} aria-label="ค้นหาผู้ใช้งาน">
          {/* Filter Bar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6 flex flex-wrap gap-3 items-center">
            <label htmlFor="filter-search" className="sr-only">
              ค้นหาชื่อผู้ใช้
            </label>
            <input
              id="filter-search"
              type="search"
              value={search}
              onChange={(e) => setsearch(e.target.value)}
              placeholder="ค้นหาชื่อผู้ใช้"
              className="flex-1 min-w-[160px] rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 motion-safe:transition-colors duration-150"
            />
            <label htmlFor="filter-sort" className="sr-only">
              เรียงลำดับ
            </label>
            <select
              id="filter-sort"
              name="sort"
              value={sort}
              onChange={(e) => setsort(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 motion-safe:transition-colors duration-150"
            >
              <option value="desc">ล่าสุด</option>
              <option value="asc">เก่าสุด</option>
            </select>
            
            <label htmlFor="filter-role" className="sr-only">
              กรองบทบาท
            </label>
            <select
              id="filter-role"
              name="role"
              value={role}
              onChange={(e) => setrole(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 motion-safe:transition-colors duration-150"
            >
              <option value="">ทุกบทบาท</option>
              {Role.map((R) => (
                <option key={R.value} value={R.value}>
                  {R.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] motion-safe:transition-all duration-150"
            >
              {loading ? "กำลังค้นหา..." : "ค้นหา"}
            </button>
          </div>

          {/* User List */}
          <div className="flex flex-col gap-4">
            {user.length === 0 && !loading && (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-gray-400"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </div>
                <p className="font-medium text-gray-700 mb-1">ไม่พบผู้ใช้งาน</p>
                <p className="text-sm text-gray-400">
                  ลองเปลี่ยนคำค้นหาหรือล้างตัวกรอง
                </p>
              </div>
            )}

            {user.map((u) => {
              const isEdit = ManageId === u.id;

              const roleLabel =
                Role.find((r) => r.value === u.role)?.label ?? u.role;

              return (
                <div
                  key={u.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
                >
                  <div className="p-5">
                    {/* User Info Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1 min-w-0">
                        <p className="text-base font-semibold text-gray-900 truncate">
                          {u.username} {u.lastname}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {u.gmail}
                        </p>
                        <span className="inline-block w-fit rounded-full bg-blue-50 border border-blue-200 px-3 py-0.5 text-xs font-medium text-blue-700">
                          {roleLabel}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onDelete(u.id)}
                          aria-label={`ลบ ${u.username} ${u.lastname}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100 hover:border-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/20 active:scale-[0.98] motion-safe:transition-all duration-150"
                        >
                          <TrashIcon />
                          ลบ
                        </button>
                        <button
                          type="button"
                          onClick={() => onManage(u)}
                          aria-label={`แก้ไข ${u.username} ${u.lastname}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20 active:scale-[0.98] motion-safe:transition-all duration-150"
                        >
                          <PencilIcon />
                          แก้ไข
                        </button>
                      </div>
                    </div>

                    {/* Inline Edit Form */}
                    {isEdit && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <label className="flex flex-col gap-1 text-xs font-medium text-gray-600">
                            ชื่อ
                            <input
                              type="text"
                              name="username"
                              placeholder="ชื่อ"
                              value={form.username}
                              onChange={onChange}
                              className="rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-normal motion-safe:transition-colors duration-150"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-medium text-gray-600">
                            นามสกุล
                            <input
                              type="text"
                              name="lastname"
                              placeholder="นามสกุล"
                              value={form.lastname}
                              onChange={onChange}
                              className="rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-normal motion-safe:transition-colors duration-150"
                            />
                          </label>
                        </div>
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <label className="flex flex-col gap-1 text-xs font-medium text-gray-600">
                            อีเมล
                            <input
                              type="email"
                              name="gmail"
                              placeholder="อีเมล"
                              value={form.gmail}
                              onChange={onChange}
                              className="rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-normal motion-safe:transition-colors duration-150"
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-xs font-medium text-gray-600">
                            บทบาท
                            <select
                              name="role"
                              onChange={onChange}
                              value={form.role}
                              className="rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-normal motion-safe:transition-colors duration-150"
                            >
                              {Role.map((R) => (
                                <option key={R.value} value={R.value}>
                                  {R.label}
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={saving === u.id}
                            onClick={() => onSubmit(u.id)}
                            className="rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] motion-safe:transition-all duration-150"
                          >
                            {saving === u.id ? "กำลังบันทึก..." : "บันทึก"}
                          </button>
                          <button
                            type="button"
                            onClick={() => onCancel()}
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 active:scale-[0.98] motion-safe:transition-all duration-150"
                          >
                            ยกเลิก
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </form>
      </div>
    </div>
  );
}
