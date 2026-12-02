"use client";
import useBookForm from "@/hooks/ManageBook/useBookForm";
import { StatusBook } from "@/utils/typeSchema";
import { DropdownMenu } from "@radix-ui/themes";
import { NumericFormat } from "react-number-format";
import PostSkeleton from "../skeletonLoading";

export default function Book() {
  const {
    onChange,
    onDelete,
    onSubmit,
    selectedCategoryName,
    GetCategory,
    onSelect,
    category,
    setcategory,
    message,
    onCategory,
    selectAdd,
    saving,
    onFileChange,
    uploadProgress,
    imagePreview,
    CancelClick,
    CancelImageClick,
    ObjectError,
    form,
    image,
    setForm,
    loading,
    pick,
    onAddType,
  } = useBookForm();

  if (loading)
    return (
      <div>
        <PostSkeleton />
      </div>
    );

  return (
    <div className="max-w-md mx-auto p-6 bg-white border border-gray-200 rounded-2xl shadow-sm text-gray-900">
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Upload Image Section */}
        <div>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={onFileChange}
            className="hidden"
          />
          <label
            htmlFor="image-upload"
            className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 cursor-pointer transition-colors"
          >
            {image ? image.name : "เลือกรูปปกหนังสือ"}
          </label>
          {ObjectError && ObjectError.image && (
            <div className="mt-1 text-xs text-red-600 font-medium">
              {ObjectError.image}
            </div>
          )}
        </div>

        {/* Image Preview & Cancel */}
        {imagePreview && (
          <div className="flex flex-col items-center gap-2 py-2">
            <img
              src={imagePreview}
              alt={form.name ? `ปกหนังสือ ${form.name}` : "ตัวอย่างปกหนังสือ"}
              className="w-[120px] h-[160px] object-cover rounded-md border border-gray-200 shadow-sm"
            />
            <button
              type="button"
              onClick={CancelImageClick}
              className="px-3 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
            >
              ลบรูป
            </button>
          </div>
        )}

        {/* Upload Progress */}
        {uploadProgress && (
          <progress
            max={100}
            value={uploadProgress ?? 0}
            className="w-full h-2 rounded overflow-hidden accent-blue-600"
          ></progress>
        )}

        {/* Book Name Input */}
        <div>
          <label htmlFor="book-name" className="sr-only">
            ชื่อหนังสือ
          </label>
          <input
            type="text"
            id="book-name"
            name="name"
            onChange={onChange}
            value={form.name}
            placeholder="ชื่อหนังสือ"
            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          {ObjectError.name && (
            <div className="mt-1 text-xs text-red-600 font-medium">
              {ObjectError.name}
            </div>
          )}
        </div>

        {/* Price Input */}
        <div>
          <label htmlFor="book-price" className="sr-only">
            ราคา
          </label>
          <NumericFormat
            id="book-price"
            name="price"
            value={form.price}
            onValueChange={(v) =>
              setForm({ ...form, price: v.floatValue ?? 0 })
            }
            suffix=" บาท"
            decimalScale={2}
            fixedDecimalScale
            thousandsGroupStyle="thousand"
            thousandSeparator=","
            placeholder="ราคา"
            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>

        {/* Stock Input */}
        <div>
          <label htmlFor="book-stock" className="sr-only">
            จำนวน
          </label>
          <NumericFormat
            id="book-stock"
            name="stock"
            value={form.stock}
            onValueChange={(v) => setForm({ ...form, stock: v.value })}
            suffix=" จำนวน"
            thousandsGroupStyle="thousand"
            thousandSeparator=","
            placeholder="จำนวน"
            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          {ObjectError.stock && (
            <div className="mt-1 text-xs text-red-600 font-medium">
              {ObjectError.stock}
            </div>
          )}
        </div>

        {/* Status Select */}
        <div>
          <label htmlFor="book-status" className="sr-only">
            สถานะของหนังสือ
          </label>
          <select
            id="book-status"
            name="status"
            value={form.status}
            onChange={onChange}
            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
          >
            <option value="">สถานะของหนังสือ</option>
            {StatusBook.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          {ObjectError && ObjectError.status && (
            <div className="mt-1 text-xs text-red-600 font-medium">
              {ObjectError.status}
            </div>
          )}
        </div>

        {/* Category Dropdown */}
        <div>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger
              type="button"
              className="w-full"
              aria-label="เลือกประเภทหนังสือ"
            >
              <div className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer">
                <span>{selectedCategoryName}</span>
                <span className="text-xs text-gray-400">▼</span>
              </div>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content className="w-[--radix-dropdown-menu-trigger-width] bg-white border border-gray-200 rounded-lg shadow-lg p-1 text-sm text-gray-800 z-50">
              {GetCategory.map((c) => (
                <DropdownMenu.CheckboxItem
                  key={c.id}
                  checked={pick.includes(c.id)}
                  onCheckedChange={() => onSelect(Number(c.id))}
                  onSelect={(e) => {
                    e.preventDefault();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer outline-none"
                >
                  <span>{c.name}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(c.id);
                    }}
                    className="text-xs text-red-600 hover:text-red-700 font-medium ml-2"
                  >
                    ลบ
                  </button>
                </DropdownMenu.CheckboxItem>
              ))}
              <DropdownMenu.Separator className="h-px bg-gray-200 my-1" />
              <DropdownMenu.Item
                onSelect={() => onAddType()}
                className="px-3 py-2 rounded-md font-medium text-gray-900 hover:bg-gray-100 cursor-pointer outline-none"
              >
                เพิ่มหมวดหมู่
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>

          {ObjectError && ObjectError.type && (
            <div className="mt-1 text-xs text-red-600 font-medium">
              {ObjectError.type}
            </div>
          )}
        </div>

        {/* Save Button */}
        <button
          disabled={saving}
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {saving ? "กำลังบันทึก..." : "บันทึกหนังสือ"}
        </button>

        {message && (
          <div className="p-2.5 bg-green-50 border border-green-200 rounded-lg text-xs text-green-700 text-center font-medium">
            {message}
          </div>
        )}
      </form>

      {/* Add Category Drawer/Form */}
      {selectAdd && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
          <input
            type="text"
            value={category}
            onChange={(e) => setcategory(e.target.value)}
            placeholder="ชื่อหมวดหมู่"
            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
          <div className="flex items-center gap-2">
            <button
              onClick={onCategory}
              className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              บันทึก
            </button>
            <button
              onClick={CancelClick}
              className="px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-lg transition-colors"
            >
              ยกเลิก
            </button>
          </div>
          {message && (
            <div className="p-2 bg-green-50 border border-green-200 rounded-lg text-xs text-green-700 text-center font-medium">
              {message}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
