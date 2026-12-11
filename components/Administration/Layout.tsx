"use client";


import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import { LogoutConfirmModal } from './modal-logout';
import { logoutUser } from '../../api/apiLogout';
import { NotificationExtension } from '../../common/extension/NotificationExtension';
import {
  IconPlus,
  IconSearch,
  IconSettings,
  IconLogout,
  IconMenu2,
  IconSun,
  IconMoon,
  IconFolder,
  IconHome,
  IconChevronDown,
  IconChevronRight,
  IconChevronLeft,
  IconClock,
  IconAlertCircle,
  IconCheck,
  IconX,
  IconNotebook,
  IconHierarchy,
  IconLayoutGrid,
  IconFilter,
  IconEye,
  IconUser,
  IconUsers,
  IconHelp,
  IconNews,
  IconBug,
  IconTrash,
  IconBell,
  IconFilePlus,
  IconClipboardList,
  IconFileText,
  IconSignature,
  IconBuildingFactory2,
  IconShieldCheck,
  IconChartBar,
  IconReportAnalytics,
  IconReportMoney,
  IconKey,
  IconBuildingWarehouse,
  IconBriefcase,
  IconMessages
} from '@tabler/icons-react';

interface Project {
  id: string;
  name: string;
  color: string; // CSS bullet indicator color class
  isOpen?: boolean;
}

interface Task {
  id: string;
  projectId: string;
  title: string;
  status: 'reprocess' | 'draft' | 'progress' | 'review' | 'rejected';
  date: string;
  priority: 'Khẩn cấp' | 'Cao' | 'Bình thường';
  tag?: string;
  countdown?: string;
  assignees: { name: string; avatarBg: string }[];
}

export default function AdministrationLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pathParts = pathname.split('/');
  const tabFromPath = pathParts[pathParts.length - 1];

  // Đọc email và kiểm tra đăng nhập
  const [userEmail, setUserEmail] = useState('Chưa đăng nhập');
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      window.location.href = '/sign-in';
      return;
    }
    const saved = localStorage.getItem('user_email');
    if (saved) setUserEmail(saved);
  }, []);
  const userInitial = userEmail ? userEmail[0].toUpperCase() : 'U';
  
  const menuIds = [
    'bang-tin-mhv',
    'tong-quan',
    'khach-hang',
    'de-xuat-bao-gia',
    'quan-ly-nhan-su',
    'nhan-su-du-an',
    'bao-gia',
    'hop-dong',
    'yeu-cau-san-xuat',
    'quan-ly-du-an',
    'tong-quat-du-an',
    'quan-ly-kinh-doanh',
    'bao-cao-tong-the',
    'quan-ly-tai-chinh',
    'quan-ly-kho',
    'quan-ly-hanh-chinh',
    'quan-tri-user',
    'ma-tran-phan-quyen',
    'trao-doi-noi-bo'
  ];
  
  const activeMenu = menuIds.includes(tabFromPath)
    ? (tabFromPath === 'tong-quan' ? 'bang-tin-mhv' : (tabFromPath === 'nhan-su-du-an' ? 'quan-ly-nhan-su' : (tabFromPath === 'tong-quat-du-an' ? 'quan-ly-kinh-doanh' : tabFromPath)))
    : 'bang-tin-mhv';

  const menuItems = [
    { id: 'bang-tin-mhv', name: 'Bảng tin MHV', icon: IconLayoutGrid },
     { id: 'trao-doi-noi-bo', name: 'Trao đổi nội bộ', icon: IconMessages },
     { id: 'quan-ly-tai-chinh', name: 'Quản lý Tài chính', icon: IconReportMoney },
    { id: 'quan-ly-nhan-su', name: 'Quản lý nhân sự', icon: IconClipboardList },
      { id: 'quan-ly-kinh-doanh', name: 'Quản lý kinh doanh', icon: IconChartBar },
      { id: 'quan-ly-kho', name: 'Quản lý kho', icon: IconBuildingWarehouse },
      { id: 'quan-ly-hanh-chinh', name: 'Quản lý hành chính', icon: IconBriefcase },
    { id: 'quan-ly-du-an', name: 'Quản lý Dự án', icon: IconFolder }, 
    { id: 'bao-cao-tong-the', name: 'Báo cáo Tổng thể', icon: IconReportAnalytics },
    { id: 'quan-tri-user', name: 'Quản trị user', icon: IconShieldCheck },
    { id: 'ma-tran-phan-quyen', name: 'Ma trận phân quyền', icon: IconKey },
  ];

  const currentMenuItem = menuItems.find(item => item.id === activeMenu) || menuItems[0];

  // Sidebar States
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleConfirmLogout = async () => {
    try {
      const res = await logoutUser();
      const message =
        (typeof res === 'object' && res !== null && res.message)
          ? res.message
          : (typeof res === 'string' && res)
          ? res
          : "Đã đăng xuất khỏi thiết bị hiện tại thành công";
      NotificationExtension.Success(message);
      router.replace('/sign-in');
    } catch (err: any) {
      const errMsg = err?.message || 'Có lỗi xảy ra khi đăng xuất';
      NotificationExtension.Warn(errMsg);
      router.replace('/sign-in');
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-50 font-sans overflow-hidden text-slate-800 antialiased">
      
      {/* Backdrop for Mobile Sidebar Drawer */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* 1. LEFT SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col h-full bg-white text-slate-700 border-r border-slate-200/80 select-none transition-all duration-300 lg:relative lg:translate-x-0 shrink-0 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } ${
        isSidebarCollapsed ? 'lg:w-16 w-64' : 'w-64'
      }`}>
        
        {/* Workspace Brand Dropdown */}
        <div className="relative px-0 py-2 border-b border-slate-100 flex items-center justify-center hover:bg-slate-50/80 transition-colors cursor-pointer overflow-hidden shrink-0">
          <Image 
            src="/logo/MHV_VN_SOLOGAN_H.png" 
            alt="Logo WorkFlow" 
            width={560} 
            height={140} 
            className="h-[240px] w-full object-contain -my-[85px] scale-115" 
            priority 
          />
          {/* Close button for Mobile Sidebar Drawer */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-3 right-3 lg:hidden p-1 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-full transition-colors cursor-pointer z-10"
            title="Đóng menu"
          >
            <IconX size={16} />
          </button>
        </div>

        {/* Projects Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5 no-scrollbar">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeMenu;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'quan-ly-du-an') {
                    if (typeof window !== 'undefined') {
                      localStorage.removeItem('selectedProjectId');
                      localStorage.removeItem('selectedDepartmentName');
                      window.dispatchEvent(new CustomEvent('reset-quan-ly-du-an'));
                    }
                  }
                  const targetPath = `/Administration/${item.id}`;
                  window.location.assign(targetPath);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between cursor-pointer gap-2.5 px-3 py-2 rounded-xl text-left transition-all duration-200 group ${
                  isSidebarCollapsed ? 'lg:justify-center lg:py-2.5 lg:px-0' : ''
                } ${
                  isActive 
                    ? 'bg-gradient-to-r from-[#406c89] to-[#345870] text-white font-bold shadow-md shadow-[#406c89]/20' 
                    : 'text-slate-650 hover:text-[#406c89] hover:bg-slate-100/90 font-semibold hover:translate-x-1'
                }`}
                title={item.name}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive 
                      ? 'bg-white/15 text-white' 
                      : 'bg-slate-100/80 text-slate-500 group-hover:bg-[#406c89]/10 group-hover:text-[#406c89]'
                  }`}>
                    <Icon size={16} className="stroke-[2.2]" />
                  </div>
                  <span className={`text-sm tracking-tight truncate ${isSidebarCollapsed ? 'lg:hidden block' : 'block'}`}>
                    {item.name}
                  </span>
                </div>

                <IconChevronRight 
                  size={14} 
                  className={`shrink-0 transition-all ${
                    isSidebarCollapsed ? 'lg:hidden' : 'block'
                  } ${
                    isActive 
                      ? 'text-white/80' 
                      : 'text-slate-350 group-hover:text-[#406c89] group-hover:translate-x-0.5'
                  }`} 
                />
              </button>
            );
          })}
        </div>

        {/* Footer Area */}
        <div className="p-3 border-t border-slate-100 space-y-2">
          {/* <div className={`flex items-center gap-2.5 ${isSidebarCollapsed ? 'justify-center p-1' : 'px-2 py-1'} bg-white/5 border border-white/10 rounded-lg`}>
            <div className="w-5.5 h-5.5 rounded-full bg-sky-400/20 border border-sky-400/30 flex items-center justify-center text-[10px] font-bold text-sky-300 shrink-0">
              L
            </div>
            {!isSidebarCollapsed && (
              <span className="text-[11px] font-semibold text-slate-300 truncate" title="lecongchien2472002@gmail.com">
                lecongchien2472002@gmail.com
              </span>
            )}
          </div> */}

          <button
            onClick={() => setIsLogoutModalOpen(true)}
            className={`w-full flex items-center gap-2 px-2 py-1.5 hover:bg-[#406c89]/10 hover:text-[#406c89] rounded text-slate-500 text-xs font-semibold transition-all cursor-pointer ${
              isSidebarCollapsed ? 'lg:justify-center lg:px-0' : ''
            }`}
            title="Đăng xuất"
          >
            <IconLogout size={14} className="shrink-0" />
            <span className={isSidebarCollapsed ? 'lg:hidden block' : 'block'}>
              Đăng xuất
            </span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN LAYOUT CONTAINER */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* TOP HEADER */}
        <header className="h-10 bg-white border-b border-slate-100 px-4 flex items-center justify-between shrink-0 select-none z-15">
          {/* Breadcrumbs & Title */}
          <div className="flex items-center gap-2.5 text-xs text-slate-400 font-semibold">
            {/* Mobile hamburger menu toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden mr-1.5 p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition-colors cursor-pointer flex items-center justify-center"
              title="Mở menu"
            >
              <IconMenu2 size={18} />
            </button>

            {/* Desktop sidebar toggle button */}
            <button 
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden lg:flex mr-1.5 p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition-colors cursor-pointer items-center justify-center"
              title={isSidebarCollapsed ? "Mở rộng menu" : "Thu gọn menu"}
            >
              {isSidebarCollapsed ? <IconChevronRight size={16} /> : <IconChevronLeft size={16} />}
            </button>
            {/* <a href="" className="hover:text-slate-600 transition-colors p-1 hover:bg-slate-50 rounded">
              <IconHome size={15} />
            </a> */}
            {/* <span>/</span> */}
            <span>Trang</span>
            <span>/</span>
            <span className="text-slate-800 font-bold bg-slate-100 px-2 py-0.5 rounded-md">
              {currentMenuItem.name}
            </span>
          </div>

          {/* Controls & Nav */}
          <div className="flex items-center gap-4">
            {/* Ẩn Bản tin theo yêu cầu
            <button className="flex items-center gap-1.5 text-xs text-indigo-600 font-bold px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full hover:bg-indigo-100/50 transition-all cursor-pointer">
              <IconNews size={13} />
              Bản tin
            </button>
            */}

            {/* Ẩn Tìm kiếm toàn cục theo yêu cầu
            <div className="relative w-44 md:w-56 group">
              <input 
                type="text" 
                placeholder="Tìm kiếm..."
                className="w-full text-xs font-medium bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-full pl-8 pr-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 transition-all"
              />
              <IconSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors" />
            </div>
            */}

            {/* Icons */}
            <div className="flex items-center gap-1 text-slate-400">
              {/* Ẩn Hướng dẫn (?) và Giao diện theo yêu cầu
              <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer" title="Hướng dẫn">
                <IconHelp size={16} />
              </button>
              <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer" title="Giao diện">
                <IconSun size={16} />
              </button>
              */}
              <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer" title="Thông báo">
                <IconBell size={16} />
              </button>
            </div>

            {/* User Account Button/Pill */}
            <div 
              onClick={() => setIsLogoutModalOpen(true)}
              className="flex items-center gap-2 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/50 hover:border-slate-300 transition-all cursor-pointer"
              title="Nhấn để đăng xuất"
            >
              <div className="w-5.5 h-5.5 rounded-full bg-sky-400/20 border border-sky-400/30 flex items-center justify-center text-[10px] font-bold text-sky-600 shrink-0">
                {userInitial}
              </div>
              <span className="text-[11px] font-semibold text-slate-600 truncate max-w-[180px] hidden sm:inline-block" title={userEmail}>
                {userEmail}
              </span>
            </div>
          </div>
        </header>

        {/* WORKSPACE CONTENT AREA */}
        <main className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
          {children}
        </main>
      </div>

      {/* MODAL XÁC NHẬN ĐĂNG XUẤT */}
      <LogoutConfirmModal 
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
}
