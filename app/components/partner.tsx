/* eslint-disable @next/next/no-img-element */
import { assetPrefix } from "@/lib/asset-prefix";

const pressArticles = [
  {
    href: "https://baoangiang.com.vn/vps-interdata-giai-phap-may-chu-ao-toi-uu-hieu-suat-va-chi-phi-a475417.html",
    thumb: "thumb-angiang.png",
    partnerLogo: "baoangiang.png",
    title: "VPS InterData: Giải pháp máy chủ ảo tối ưu hiệu suất và chi phí",
  },
  {
    href: "https://baohatinh.vn/thue-vps-tai-interdata-giai-phap-toi-uu-ha-tang-online-cho-doanh-nghiep-post304939.html",
    thumb: "Thumb-baohatinh.jpg",
    partnerLogo: "baohatinh.png",
    title: "Thuê VPS tại InterData: Giải pháp tối ưu hạ tầng online cho doanh nghiệp",
  },
  {
    href: "https://vnexpress.net/interdata-dua-giai-phap-viet-ra-thi-truong-quoc-te-4539197.html",
    thumb: "thumb-vnexpress.webp",
    partnerLogo: "vnexpress.png",
    title: "InterData đưa giải pháp Việt ra thị trường quốc tế",
  },
  {
    href: "https://thanhnien.vn/interdata-va-vnpt-hop-tac-chien-luoc-va-khai-thac-ha-tang-datacenter-185240701161300605.htm",
    thumb: "thumb-baothanhnien.webp",
    partnerLogo: "baothanhnien.webp",
    title: "InterData và VNPT hợp tác chiến lược và khai thác hạ tầng Datacenter",
  },
  {
    href: "https://cafef.vn/interdata-tang-mien-phi-luu-tru-web-nvme-dung-luong-6gb-toc-do-mang-1gbps-20230223134836995.chn",
    thumb: "thumb-cafef.png",
    partnerLogo: "cafef.png",
    title: "InterData tặng miễn phí lưu trữ web NVMe dung lượng 6GB, tốc độ mạng 1Gbps",
  },
  {
    href: "https://vtv.vn/cong-nghe/greencloud-hop-tac-cung-interdata-trien-khai-ha-tang-server-tai-viet-nam-20230411104845847.htm",
    thumb: "thumb-vtv.png",
    partnerLogo: "vtv.webp",
    title: "GreenCloud hợp tác cùng InterData triển khai hạ tầng Server tại Việt Nam",
  },
  {
    href: "https://dantri.com.vn/suc-manh-so/interdata-ra-mat-goi-cloud-server-network-port-10gbps-tai-viet-nam-20221123162831826.htm",
    thumb: "thumb-dantri.webp",
    partnerLogo: "dantri.webp",
    title: "InterData ra mắt gói Cloud Server Network Port 10Gbps tại Việt Nam",
  },
  {
    href: "https://www.24h.com.vn/doanh-nghiep/interdata-va-eztech-ky-ket-thoa-thuan-hop-tac-chien-luoc-cung-cap-giai-phap-ha-tang-datacenter-c849a1569291.html",
    thumb: "thumb-24h.jpg",
    partnerLogo: "24h.png",
    title:
      "InterData và EZTech ký kết thỏa thuận hợp tác chiến lược cung cấp giải pháp hạ tầng Datacenter",
  },
  {
    href: "https://vietnamnet.vn/interdata-hop-tac-vnpt-khai-thac-ha-tang-datacenter-va-cac-dich-vu-the-manh-2301215.html",
    thumb: "thumb-vietnamnet.jpg",
    partnerLogo: "Logo_Vietnamnet.png",
    title: "InterData hợp tác VNPT khai thác hạ tầng Datacenter và các dịch vụ thế mạnh",
  },
  {
    href: "https://baolamdong.vn/thong-tin-can-biet/202405/le-ky-ket-mou-giua-interdata-va-truong-dai-hoc-yersin-da-lat-b180e1a/",
    thumb: "thumb-lamdong.jpg",
    partnerLogo: "lamdong.png",
    title: "Lễ ký kết MOU giữa InterData và Trường Đại học Yersin Đà Lạt",
  },
  {
    href: "https://vtcnews.vn/interdata-hop-tac-cung-eztech-phat-trien-ha-tang-server-cloud-gpu-ar872150.html",
    thumb: "thumb-vtc.webp",
    partnerLogo: "vtcnews.webp",
    title: "InterData hợp tác cùng EZTech phát triển hạ tầng server cloud GPU",
  },
];

export default function Partners() {
  const pressLoops = [pressArticles, pressArticles];

  return (
    <section className="content-section press-section">
      <div className="container">
        <div className="se-head">
          <span className="section-kicker">Truyền thông &amp; báo chí</span>
          <h2 className="se-title-2 font-800">
            Báo Chí Nói Gì Về InterData?
          </h2>
          <p>
            Các dấu mốc về hạ tầng, công nghệ và hợp tác của InterData được
            ghi nhận trên nhiều kênh báo chí.
          </p>
        </div>
      </div>

      <div className="press-rail" aria-label="Bài viết báo chí về InterData">
        <div className="press-track">
          {pressLoops.map((items, loopIndex) => (
            <div className="press-loop" key={loopIndex}>
              {items.map((item) => (
                <a
                  className="press-card"
                  href={item.href}
                  key={`${loopIndex}-${item.href}`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  <div className="press-card-image">
                    <img
                      src={`${assetPrefix}/assets/images/press/${item.thumb}`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <span>
                      <img
                        src={`${assetPrefix}/assets/images/press/${item.partnerLogo}`}
                        alt="Logo đơn vị báo chí"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  </div>
                  <div className="press-card-body">
                    <h3>{item.title}</h3>
                    <span>
                      Đọc bài viết
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
