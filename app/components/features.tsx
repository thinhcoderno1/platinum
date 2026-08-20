type IconProps = { className?: string };

function CheckCircleIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.3 12.4l2.4 2.4 5-5.3" />
    </svg>
  );
}

function BackupIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.5 17.5a4 4 0 0 1-.6-7.95 5 5 0 0 1 9.4-2.05A4.2 4.2 0 0 1 17 17.5H7.5z" />
      <path d="M12 10.2v5.1" />
      <path d="M10.1 13.4l1.9 1.9 1.9-1.9" />
    </svg>
  );
}

function KeyIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="7.5" cy="15.5" r="3" />
      <line x1="9.6" y1="13.4" x2="18.5" y2="4.5" />
      <line x1="14.3" y1="8.7" x2="16.6" y2="11" />
      <line x1="16.5" y1="6.5" x2="18.8" y2="8.8" />
    </svg>
  );
}

function HeadsetIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 13.5a7.5 7.5 0 0 1 15 0" />
      <rect x="3" y="13.5" width="4" height="6" rx="1.6" />
      <rect x="17" y="13.5" width="4" height="6" rx="1.6" />
      <path d="M19 19.5v.5a2.5 2.5 0 0 1-2.5 2.5H15" />
    </svg>
  );
}

function SlidersIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4.5" y1="6.5" x2="19.5" y2="6.5" />
      <circle cx="9" cy="6.5" r="1.7" fill="currentColor" stroke="none" />
      <line x1="4.5" y1="12" x2="19.5" y2="12" />
      <circle cx="15" cy="12" r="1.7" fill="currentColor" stroke="none" />
      <line x1="4.5" y1="17.5" x2="19.5" y2="17.5" />
      <circle cx="11" cy="17.5" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function RocketIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2.5c2.6 2.1 4.1 5.6 4.1 9 0 2-.9 3.9-1.9 5l-2.2 3-2.2-3c-1-1.1-1.9-3-1.9-5 0-3.4 1.5-6.9 4.1-9z" />
      <circle cx="12" cy="10" r="1.6" />
      <path d="M8.3 15.2c-2 .3-3.1 2-3.1 4.8 1.9-.4 3.4-1.6 3.7-3.4" />
      <path d="M15.7 15.2c2 .3 3.1 2 3.1 4.8-1.9-.4-3.4-1.6-3.7-3.4" />
    </svg>
  );
}

const accentColors = [
  "#0e93a8",
  "#e3543b",
  "#c99400",
  "#9b4fe0",
  "#1fa87a",
  "#e0791f",
];

const reasons: [typeof CheckCircleIcon, string, string][] = [
  [CheckCircleIcon, "Uptime 99.9%", "Hạ tầng được vận hành hướng đến mức uptime 99.9%, phù hợp website và ứng dụng cần duy trì truy cập ổn định."],
  [BackupIcon, "Backup định kỳ", "Dữ liệu được sao lưu theo lịch của dịch vụ. Với dữ liệu quan trọng, bạn vẫn nên duy trì thêm bản backup độc lập."],
  [KeyIcon, "Full root access", "Toàn quyền quản trị để cài phần mềm, cấu hình dịch vụ, phân quyền và tối ưu máy chủ theo workload riêng."],
  [HeadsetIcon, "Support 24/7", "Đội ngũ kỹ thuật tiếp nhận yêu cầu 24/7 qua hệ thống hỗ trợ khi VPS phát sinh vấn đề cần kiểm tra."],
  [SlidersIcon, "Quản trị VPS trực quan, dễ dùng", "Thực hiện các thao tác phổ biến như bật, tắt, khởi động lại hoặc cài lại hệ điều hành từ giao diện quản trị."],
  [RocketIcon, "Nâng cấp dễ dàng", "Có thể chuyển lên cấu hình CPU, RAM và dung lượng cao hơn khi lưu lượng hoặc quy mô ứng dụng tăng."],
];

export default function Features() {
  return (
    <section className="se-iv pb-90 content-section reasons-section">
      <div className="container">
        <div className="se-head">
          <span className="section-kicker">Benefits</span>
          <h2 className="se-title-2 font-800">
            Vì Sao Nên Thuê VPS Platinum?
          </h2>
          <p>
            Giá chỉ là một phần của quyết định. Khả năng quản trị, nâng cấp,
            sao lưu và nhận hỗ trợ mới quyết định trải nghiệm sử dụng lâu dài.
          </p>
        </div>
        <div className="space space-sm" />
        <div className="row justify-content-center">
          {reasons.map(([Icon, title, text], index) => (
            <div className="reason col-xl-4 col-lg-4 col-md-6 mb-2" key={title}>
              <article className={`box color-${(index % 6) + 1}`}>
                <div className="icon" style={{ color: accentColors[index % 6] }}>
                  <Icon />
                </div>
                <h3 className="box-title">{title}</h3>
                <p className="box-para !text-gray-500">{text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
