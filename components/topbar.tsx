"use client";
import 'tailwindcss/tailwind.css';

const topBarLinks = [
  { label: "Gửi ticket", href: "https://support.interdata.vn/submitticket.php" },
  { label: "Giới thiệu", href: "/about-us" },
  { label: "Liên hệ", href: "/contact" },
  { label: "Đăng nhập", href: "https://support.interdata.vn/index.php?rp=/login" },
];

const TopNavbar = () => {
  return (
    <div className="flex sticky top-0 justify-center items-center bg-blue-500 top-navbar style-1" style={{ height: '50px' }}>
      <div className="container px-4 mx-auto">
        <div className="content">
          <div className="flex justify-end items-center py-2">
            <div className="flex items-center space-x-4 text-sm text-white">
              {topBarLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:underline"
                  {...(link.href.startsWith("http") ? { rel: "nofollow" } : {})}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;

