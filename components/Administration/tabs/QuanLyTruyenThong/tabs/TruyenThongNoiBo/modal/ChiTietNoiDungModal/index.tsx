'use client';

import HoSoBaiVietForm, { type ContentFormValues } from '../components/HoSoBaiVietForm';

type Props = { content: ContentFormValues; onClose: () => void; onSubmit: (values: ContentFormValues) => void };

/** Modal mở khi bấm vào một ô nội dung. */
export default function ChiTietNoiDungModal({ content, onClose, onSubmit }: Props) {
  return <HoSoBaiVietForm heading="HỒ SƠ BÀI VIẾT" submitLabel="Lưu thay đổi" initialValues={content} onClose={onClose} onSubmit={onSubmit} />;
}
