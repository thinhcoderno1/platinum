/* eslint-disable @next/next/no-img-element */
import { assetPrefix } from "@/lib/asset-prefix";

const utilities = [
  {
    name: "Linux / Windows",
    description:
      "Chọn hệ điều hành phù hợp với stack, phần mềm và kinh nghiệm quản trị của bạn.",
    icon: "server.svg",
  },
  {
    name: "OpenClaw",
    description:
      "Triển khai môi trường OpenClaw nhanh hơn từ thư viện ứng dụng có sẵn.",
    icon: "openclaw-icon.png",
  },
  {
    name: "n8n",
    description:
      "Tạo máy chủ automation riêng để kết nối ứng dụng, API và quy trình nội bộ.",
    icon: "n8n-icon.png",
    link: "/vps-n8n/",
  },
  {
    name: "EzyPlatform",
    description:
      "Khởi tạo nền tảng quản trị theo mẫu, giảm các bước cấu hình ban đầu.",
    icon: "ezyplatform-icon.png",
  },
  {
    name: "WPTangToc",
    description:
      "Chuẩn bị môi trường WordPress tối ưu để bắt đầu xây dựng và tăng tốc website.",
    icon: "wptangtoc-icon.png",
  },
];

export default function Utilities() {
  return (
    <section className="content-section utilities-section">
      <div className="container">
        <div className="se-head">
          <span className="section-kicker">Rút ngắn thời gian triển khai</span>
          <h2 className="se-title-2 font-800">
            Tiện Ích Sẵn - 1 Click Install Là Dùng
          </h2>
          <p>
            Chọn hệ điều hành hoặc ứng dụng từ bảng quản trị để giảm công đoạn
            cài đặt thủ công. Sau khi khởi tạo, bạn vẫn có thể tùy chỉnh theo yêu
            cầu của dự án.
          </p>
        </div>
        <div className="utilities-grid">
          {utilities.map((utility) => (
            <article className="utility-card" key={utility.name}>
              <img
                src={`${assetPrefix}/assets/images/icons/${utility.icon}`}
                alt=""
              />
              <h3>{utility.name}</h3>
              <p>{utility.description}</p>
              {/* {utility.link && <a href={utility.link}>Xem VPS n8n →</a>} */}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
