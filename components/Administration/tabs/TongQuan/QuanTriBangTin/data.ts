export type CoCheXuatBan = 'Phê duyệt' | 'Đăng trực tiếp theo quyền' | 'Tiếp nhận và đánh giá';

export interface ChuyenMuc {
  ma: string;
  ten: string;
  nguoiTao: string;
  coChe: CoCheXuatBan;
}

export const chuyenMucs: ChuyenMuc[] = [
  { ma: 'CM01', ten: 'Thông báo chính thức', nguoiTao: 'BGĐ, người được ủy quyền', coChe: 'Phê duyệt' },
  { ma: 'CM02', ten: 'Bản tin dự án', nguoiTao: 'Quản lý, nhân sự', coChe: 'Phê duyệt' },
  { ma: 'CM03', ten: 'Vinh danh & khen thưởng', nguoiTao: 'Quản lý, nhân sự', coChe: 'Phê duyệt' },
  { ma: 'CM04', ten: 'Con người MHV', nguoiTao: 'Toàn thể nhân sự', coChe: 'Đăng trực tiếp theo quyền' },
  { ma: 'CM05', ten: 'Văn hóa & sự kiện', nguoiTao: 'Toàn thể nhân sự', coChe: 'Đăng trực tiếp theo quyền' },
  { ma: 'CM06', ten: 'Chuyên nghề & kiến thức', nguoiTao: 'Toàn thể nhân sự', coChe: 'Đăng trực tiếp theo quyền' },
  { ma: 'CM07', ten: 'Sáng kiến cải tiến', nguoiTao: 'Toàn thể nhân sự', coChe: 'Tiếp nhận và đánh giá' },
  { ma: 'CM08', ten: 'Góc chia sẻ', nguoiTao: 'Toàn thể nhân sự', coChe: 'Đăng trực tiếp theo quyền' },
  { ma: 'CM09', ten: 'Thư viện quy trình', nguoiTao: 'Người được phân quyền', coChe: 'Phê duyệt' },
  { ma: 'CM10', ten: 'Khảo sát & bình chọn', nguoiTao: 'Người được phân quyền', coChe: 'Phê duyệt' },
];
