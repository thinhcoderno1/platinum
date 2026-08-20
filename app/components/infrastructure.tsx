/* eslint-disable @next/next/no-img-element */
type IconProps = { className?: string };

function CpuIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <rect x="10.5" y="10.5" width="3" height="3" />
      <line x1="9" y1="2.5" x2="9" y2="7" />
      <line x1="15" y1="2.5" x2="15" y2="7" />
      <line x1="9" y1="17" x2="9" y2="21.5" />
      <line x1="15" y1="17" x2="15" y2="21.5" />
      <line x1="2.5" y1="9" x2="7" y2="9" />
      <line x1="2.5" y1="15" x2="7" y2="15" />
      <line x1="17" y1="9" x2="21.5" y2="9" />
      <line x1="17" y1="15" x2="21.5" y2="15" />
    </svg>
  );
}

function StorageIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="7.5" width="16" height="11" rx="2.2" />
      <line x1="4" y1="13" x2="20" y2="13" />
      <circle cx="7.5" cy="15.6" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="11" cy="15.6" r="0.9" fill="currentColor" stroke="none" />
      <path d="M15.3 10.1l-1.5 1.8h2.1l-1.5 1.8" />
    </svg>
  );
}

function GaugeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16a7.5 7.5 0 1 1 15 0" />
      <line x1="12" y1="16" x2="15.5" y2="10.8" />
      <circle cx="12" cy="16" r="1.3" fill="currentColor" stroke="none" />
      <line x1="4.5" y1="16" x2="3" y2="16" />
      <line x1="19.5" y1="16" x2="21" y2="16" />
    </svg>
  );
}

function BandwidthIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 9.5a3 3 0 1 0 0 6c1.6 0 2.8-1.2 4-2.7l1-1.1c1.2-1.5 2.4-2.7 4-2.7a3 3 0 1 1 0 6c-1.6 0-2.8-1.2-4-2.7l-1-1.1c-1.2-1.5-2.4-2.7-4-2.7z" />
    </svg>
  );
}

function GlobeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <ellipse cx="12" cy="12" rx="3.3" ry="8" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <path d="M5.3 7.5h13.4" />
      <path d="M5.3 16.5h13.4" />
    </svg>
  );
}

function ServerRackIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4.5" y="4" width="15" height="6" rx="1.4" />
      <rect x="4.5" y="14" width="15" height="6" rx="1.4" />
      <circle cx="7.5" cy="7" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="7.5" cy="17" r="0.9" fill="currentColor" stroke="none" />
      <line x1="11" y1="7" x2="16.5" y2="7" />
      <line x1="11" y1="17" x2="16.5" y2="17" />
    </svg>
  );
}

function ShieldIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3.5l6.5 2.6v5.4c0 4.4-2.8 7.3-6.5 8.9-3.7-1.6-6.5-4.5-6.5-8.9V6.1L12 3.5z" />
      <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
    </svg>
  );
}

function LayersIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3.5l8 4-8 4-8-4 8-4z" />
      <path d="M4 11.5l8 4 8-4" />
      <path d="M4 15.5l8 4 8-4" />
    </svg>
  );
}

const items = [
  {
    Icon: CpuIcon,
    title: "CPU Intel Platinum thế hệ mới",
    text: "Nền tảng CPU máy chủ Intel Xeon Platinum đáp ứng các workload cần xử lý ổn định và hoạt động liên tục.",
  },
  {
    Icon: StorageIcon,
    title: "Lưu trữ NVMe U.2 Gen 4",
    text: "Hệ thống lưu trữ tối ưu tốc độ truy xuất, hỗ trợ website, cơ sở dữ liệu và ứng dụng phản hồi nhanh hơn.",
  },
  {
    Icon: GaugeIcon,
    title: "Network 200-300Mbps",
    text: "Đường truyền trong nước giúp rút ngắn độ trễ đến người dùng Việt Nam. Kết quả thực tế còn phụ thuộc tuyến mạng và vị trí truy cập.",
  },
  {
    Icon: BandwidthIcon,
    title: "Unlimited Bandwidth Monthly",
    text: "Không áp hạn mức tổng dung lượng truyền tải theo tháng; tốc độ sử dụng tuân theo network port của gói.",
  },
  {
    Icon: GlobeIcon,
    title: "IPv4 riêng",
    text: "Mỗi VPS có địa chỉ IPv4 riêng để truy cập từ xa, trỏ tên miền và triển khai dịch vụ độc lập.",
  },
  {
    Icon: ServerRackIcon,
    title: "Datacenter Việt Nam",
    text: "Hạ tầng đặt tại Việt Nam, phù hợp dự án ưu tiên kết nối nội địa và cần đội ngũ kỹ thuật trong nước.",
  },
  {
    Icon: ShieldIcon,
    title: "Anti-DDoS bảo vệ hệ thống",
    text: "Lớp bảo vệ hạ tầng hỗ trợ giảm thiểu rủi ro tấn công DDoS. Hiệu quả còn tùy lưu lượng và hình thức tấn công.",
  },
  {
    Icon: LayersIcon,
    title: "Tài nguyên riêng",
    text: "CPU, RAM và dung lượng được cấp theo cấu hình đã chọn, tạo môi trường máy chủ ảo tách biệt để chủ động vận hành.",
  },
];

export default function Infrastructure() {
  return (
    <section className="content-section infrastructure-section">
      <div className="container">
        <div className="se-head">
          <span className="section-kicker">Technology</span>
          <h2 className="se-title-2 font-800">
            Nền Tảng Hạ Tầng Của VPS Platinum
          </h2>
          <p>
            Hiệu năng không chỉ đến từ CPU. Lưu trữ, đường truyền, vị trí
            datacenter và lớp ảo hóa cùng quyết định trải nghiệm vận hành thực tế.
          </p>
        </div>
        <div className="infrastructure-grid">
          {items.map(({ Icon, title, text }) => (
            <article className="infrastructure-card" key={title}>
              <span className="infrastructure-icon">
                <Icon />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
