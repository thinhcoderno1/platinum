/* eslint-disable @next/next/no-img-element */
import { Metadata } from "next";
import { assetPrefix } from "@/lib/asset-prefix";
import { Prices } from "@/types";
import Loader from "./components/loader";
import BestPlans from "./components/best-plans";
import PricingTable from "./components/pricing-table";
import Infrastructure from "./components/infrastructure";
import Features from "./components/features";
import Utilities from "./components/utilities";
import Customers from "./components/customers";
import Partners from "./components/partner";
import Faq from "./components/faq";
// Tạm ẩn: import SeoGuide from "./components/seo-guide";
import Menu from "@/components/menu";
import MenuMobile from "@/components/MenuMobile";
import TopNavbar from "@/components/topbar";
import Footer from "./components/footer";

const title = "Thuê VPS Platinum Giá Rẻ, CPU Intel Platinum | InterData";
const description =
  "Thuê VPS Platinum tại Việt Nam với CPU Intel Platinum, SSD NVMe U.2 Gen 4, IPv4 riêng, băng thông không giới hạn và hỗ trợ kỹ thuật 24/7.";

export const metadata: Metadata = {
  metadataBase: new URL("https://interdata.vn"),
  title,
  description,
  keywords: [
    "VPS Platinum",
    "thuê VPS Platinum",
    "VPS Platinum giá rẻ",
    "VPS Intel Platinum",
    "VPS NVMe U.2",
    "VPS Việt Nam",
  ],
  icons: {
    icon: "https://interdata.vn/assets/favicon.ico",
    shortcut: "https://interdata.vn/assets/favicon.ico",
    apple: "https://interdata.vn/assets/favicon.ico",
  },
  alternates: {
    canonical: "https://interdata.vn/platinum/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://interdata.vn/platinum/",
    title,
    description,
    images: ["https://interdata.vn/assets/og-images/interdata-og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

async function getPrices(gid: number): Promise<Prices | null> {
  try {
    const response = await fetch(
      `https://support.interdata.vn/packages.php?gid=${gid}&module`,
      { next: { revalidate: 60 } },
    );

    if (!response.ok) return null;
    return (await response.json()) as Prices;
  } catch {
    return null;
  }
}

function HeroServerVisual() {
  const ledColors = ["#62f5be", "#6ed8ff"];

  return (
    <div className="hero-server-visual" aria-label="Hạ tầng VPS Platinum">
      {/* Tạm ẩn:
      <span className="hero-orbit orbit-stable">Ổn định 24/7</span>
      <span className="hero-orbit orbit-nvme">NVMe U.2</span>
      <span className="hero-orbit orbit-performance">Hiệu năng cao</span>
      <span className="hero-orbit orbit-saving">Tiết kiệm</span>
      */}
      <svg
        className="hero-server-svg"
        viewBox="0 0 520 460"
        role="img"
        aria-labelledby="serverTitle serverDesc"
      >
        <title id="serverTitle">Cụm máy chủ VPS Platinum dạng isometric</title>
        <desc id="serverDesc">
          Cụm máy chủ ba tầng phát sáng, kết nối với vòng mạng lưới và đèn
          trạng thái hoạt động xung quanh.
        </desc>
        <defs>
          <linearGradient id="serverTop" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f5f9ff" />
            <stop offset=".55" stopColor="#d7e6ff" />
            <stop offset="1" stopColor="#a6c3ff" />
          </linearGradient>
          <linearGradient id="serverFront" x1="0" x2="1">
            <stop offset="0" stopColor="#3d51a6" />
            <stop offset=".6" stopColor="#242f66" />
            <stop offset="1" stopColor="#131a3d" />
          </linearGradient>
          <linearGradient id="serverSide" x1="0" x2="1">
            <stop offset="0" stopColor="#8355ec" />
            <stop offset=".6" stopColor="#4c1fac" />
            <stop offset="1" stopColor="#250b5c" />
          </linearGradient>
          <linearGradient id="spineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8ff5ff" />
            <stop offset=".5" stopColor="#8b7bff" />
            <stop offset="1" stopColor="#c39dff" />
          </linearGradient>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8ff5ff" stopOpacity=".9" />
            <stop offset="1" stopColor="#c39dff" stopOpacity=".2" />
          </linearGradient>
          <filter id="serverShadow" x="-30%" y="-30%" width="160%" height="180%">
            <feDropShadow dx="0" dy="22" stdDeviation="16" floodColor="#12004d" floodOpacity=".4" />
          </filter>
          <filter id="softGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        <ellipse cx="260" cy="404" rx="168" ry="30" fill="#170a56" opacity=".38" filter="url(#softGlow)" />
        <ellipse cx="260" cy="404" rx="168" ry="30" fill="none" stroke="#ffffff" strokeOpacity=".14" />

        <ellipse
          className="hero-orbit-ring"
          cx="260"
          cy="220"
          rx="222"
          ry="152"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="2"
          strokeDasharray="1.5 11"
          strokeLinecap="round"
          opacity=".6"
        />
        {[
          [61, 157],
          [459, 283],
        ].map(([nx, ny]) => (
          <g key={`${nx}-${ny}`}>
            <circle cx={nx} cy={ny} r="7" fill="#9ff3ff" opacity=".5" filter="url(#softGlow)" />
            <circle cx={nx} cy={ny} r="3.5" fill="#eafcff" />
          </g>
        ))}

        <path
          className="hero-server-spine"
          d="M128 72 V345"
          stroke="url(#spineGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".55"
        />
        {[75, 167, 259, 333].map((ny) => (
          <g key={ny}>
            <circle cx="128" cy={ny} r="6" fill="#9bd7ff" opacity=".45" filter="url(#softGlow)" />
            <circle cx="128" cy={ny} r="3" fill="#eafcff" />
          </g>
        ))}

        <g className="hero-stack" filter="url(#serverShadow)">
          {[0, 92, 184].map((offset, unitIndex) => (
            <g key={offset} transform={`translate(0 ${offset})`}>
              <path d="M140 75 250 20l132 58-111 57z" fill="url(#serverTop)" />
              <path d="M140 75 250 20" fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round" />
              <path d="m140 75 131 60v75l-131-61z" fill="url(#serverFront)" />
              <path d="m271 135 111-57v75l-111 57z" fill="url(#serverSide)" />
              <path d="m158 91 96 44v11l-96-44z" fill="#0a1233" opacity=".85" />
              <path d="m158 108 96 44" stroke="#ffffff" strokeOpacity=".1" strokeWidth="1.5" />
              <path d="m158 122 96 44" stroke="#ffffff" strokeOpacity=".08" strokeWidth="1.5" />
              <circle cx="175" cy="119" r="8" fill={ledColors[unitIndex % 2]} opacity=".4" filter="url(#softGlow)" />
              <circle cx="175" cy="119" r="4" fill={ledColors[unitIndex % 2]} />
              <circle cx="193" cy="127" r="8" fill={ledColors[(unitIndex + 1) % 2]} opacity=".4" filter="url(#softGlow)" />
              <circle cx="193" cy="127" r="4" fill={ledColors[(unitIndex + 1) % 2]} />
              <path d="m222 134 31 14" stroke="#d3e3ff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
            </g>
          ))}
        </g>

        {[
          [70, 118, 2, "#ffffff", ".5"],
          [462, 92, 3, "#9ff3ff", ".6"],
          [432, 358, 2.5, "#c9b6ff", ".5"],
          [46, 298, 2, "#79dcff", ".45"],
          [304, 414, 2, "#ffffff", ".35"],
          [402, 58, 2, "#c39dff", ".5"],
        ].map(([cx, cy, r, fill, opacity]) => (
          <circle key={`${cx}-${cy}`} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity={opacity as string} />
        ))}
      </svg>
    </div>
  );
}

export default async function Home() {
  const [bestPlanPrices, currentPrices, viettelHcmPrices] = await Promise.all([
    getPrices(100),
    getPrices(29),
    getPrices(101),
  ]);

  return (
    <>
      <div>
        <Loader />
        <nav className="theme-navbar fixed top-0 left-0 right-0 z-50">
          <TopNavbar />
          <div className="container-fluid">
            <div className="nav-top flex items-center justify-between">
              <MenuMobile />
              <a href="/" className="brand flex items-center" aria-label="InterData">
                <img
                  src="https://interdata.vn/assets/LogoNewSlogan-07.png"
                  width={144}
                  height={48}
                  className="lt-img img-fluid !h-12"
                  alt="InterData"
                />
              </a>
              <Menu />
              <div className="options md:flex align-items-center justify-content-end">
                <div className="buttons">
                  <a
                    href="https://support.interdata.vn/index.php?rp=/store/inter-platinum-series-2026"
                    target="_blank"
                    rel="nofollow"
                    className="btn btn-fill-primary btn-sm btn-rounded shadow-off text-uppercase mr--sm"
                  >
                    Đăng ký ngay
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <header className="main-header platinum-hero mt-[80px]">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6 text-xl-left text-center hero-copy">
                <span className="hero-saving-badge">Tiết kiệm đến 80%</span>
                <h1 className="title-1 mb-1 mx-xl-0 mx-auto">VPS Platinum</h1>
                <p className="hero-subheading">Giá Rẻ - Chất Lượng Cao</p>
                <p className="para-1 mb-3 mx-xl-0 mx-auto">
                  Khởi chạy website, ứng dụng và hệ thống riêng trên hạ tầng
                  Intel Platinum tại Việt Nam. VPS dùng SSD NVMe U.2 Gen 4,
                  tài nguyên được cấp theo gói và đội ngũ kỹ thuật luôn sẵn sàng
                  hỗ trợ khi bạn cần.
                </p>
                <ul className="hero-feature-list" aria-label="Điểm nổi bật">
                  {[
                    "CPU Intel Platinum",
                    "SSD NVMe U.2 Gen 4",
                    "Uptime 99.9%",
                    "Support 24/7",
                  ].map((feature) => (
                    <li key={feature}>
                      <img src={assetPrefix + "/assets/images/icons/check-circle.svg"} alt="" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="buttons hero-buttons">
                  <a href="#best-plans" className="btn btn-fill-primary shadow-off rounded-lg">
                    Xem bảng giá
                  </a>
                  <a href="https://www.facebook.com/interdata.com.vn" className="btn hero-secondary-btn shadow-off rounded-lg">
                    Chat với tư vấn viên
                  </a>
                </div>
              </div>
              <div className="col-xl-6">
                <HeroServerVisual />
              </div>
            </div>
          </div>
        </header>

        <main>
          <BestPlans products={bestPlanPrices?.products ?? []} />
          <PricingTable
            fptProducts={currentPrices?.products ?? []}
            viettelHcmProducts={viettelHcmPrices?.products ?? []}
          />

          <Infrastructure />
          <Features />
          <Utilities />
          <Customers />
          <Partners />
          <Faq />
          {/* Tạm ẩn: <SeoGuide /> */}
        </main>
      </div>
      <Footer />
    </>
  );
}
