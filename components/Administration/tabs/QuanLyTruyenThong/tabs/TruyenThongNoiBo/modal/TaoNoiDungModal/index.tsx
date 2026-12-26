'use client';

import HoSoBaiVietForm, { type ContentFormValues } from '../components/HoSoBaiVietForm';

type Props = { onClose: () => void; onSubmit: (values: ContentFormValues) => void };

/** Modal mở từ nút "Tạo nội dung". */
export default function TaoNoiDungModal({ onClose, onSubmit }: Props) {
  return <HoSoBaiVietForm heading="TẠO NỘI DUNG" submitLabel="Lưu hồ sơ" onClose={onClose} onSubmit={onSubmit} />;
}
