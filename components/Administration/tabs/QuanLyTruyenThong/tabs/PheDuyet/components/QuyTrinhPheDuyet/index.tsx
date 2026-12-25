const steps = [
  { title: '01. Soạn thảo nội dung', detail: 'Nhân viên PR & Thiết kế', color: 'bg-[#e4e7eb]' },
  { title: '02. Kiểm tra nội dung và Media', detail: 'Quản lý phụ trách truyền thông', color: 'bg-[#d7e5ef]' },
  { title: '03. Kiểm tra quyền công bố', detail: 'Quản lý dự án / Kinh doanh khi cần thiết', color: 'bg-[#f3ebc9]' },
  { title: '04. Phê duyệt xuất bản', detail: 'Người có thẩm quyền theo phân cấp', color: 'bg-[#d6e8e0]' },
  { title: '05. Lên lịch hoặc đăng bài', detail: 'Nhân viên quản trị kênh truyền thông', color: 'bg-[#d7e5ef]' },
  { title: '06. Lưu trữ và đánh giá', detail: 'Ghi nhận bài đã đăng và kết quả truyền thông', color: 'bg-[#e4e7eb]' },
];

export default function QuyTrinhPheDuyet() {
  return (
    <section className="rounded-lg border border-[#e1e6e0] bg-white p-2.5 text-slate-800">
      <header className="mb-2">
        <h2 className="text-[10px] font-semibold leading-4">Quy trình phê duyệt</h2>
        <p className="text-[8px] leading-3 text-slate-500">Xây dựng quy trình linh hoạt theo loại nội dung — không phải bài nào cũng trình Ban Giám đốc.</p>
      </header>
      <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {steps.map((step) => (
          <li key={step.title} className={`flex min-h-9 flex-col justify-center rounded-md px-1.5 py-1 ${step.color}`}>
            <h3 className="truncate text-[8px] font-semibold leading-3 text-slate-800">{step.title}</h3>
            <p className="truncate text-[7px] leading-3 text-slate-600">{step.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}