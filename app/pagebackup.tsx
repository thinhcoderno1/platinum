/* eslint-disable @next/next/no-img-element */
import Loader from "./components/loader";
import PricingTable from "./components/pricing-table";
import Features from "./components/features";
import Customers from "./components/customers";
import Consultant from "./components/consultant";
import { Prices } from "@/types";
import { Metadata } from "next";
import { assetPrefix } from "@/lib/asset-prefix";
import Menu from "@/components/menu";
import MenuMobile from "@/components/MenuMobile";

import TopNavbar from "@/components/topbar";
import Footer from "./components/footer";
import Faq from "./components/faq";
const title = "Thuê VPS Platinum Giá Rẻ – Tốc Độ Cao – Uy Tín | InterData";
const description =
  "Thuê VPS Platinum với CPU Intel Xeon thế hệ mới – SSD NVMe U.2 – Uptime 99,9% – Miễn Phí DirectAdmin & SSL – Support 24/7.";

const keywords =
  "vps, vps platinum, server ảo, máy chủ ảo, vps cấu hình cao, vps tốc độ cao, vps chất lượng cao, dịch vụ vps, vps giá rẻ, vps uy tín, dịch vụ vps uy tín, vps chuyên nghiệp, vps doanh nghiệp, máy chủ riêng ảo, interdata, interdata vps";

export const metadata: Metadata = {
  metadataBase: new URL("https://interdata.vn/platinum"),
  title,
  description,
  keywords,
  icons: {
    icon: "https://interdata.vn/platinum/favicon.png",
    shortcut: "https://interdata.vn/platinum/favicon.png",
    apple: "https://interdata.vn/platinum/favicon.png",
    other: {
      rel: "https://interdata.vn/platinum/favicon.png",
      url: "https://interdata.vn/platinum/favicon.png",
    },
  },
  alternates: {
    canonical: "https://interdata.vn/platinum",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://interdata.vn/platinum",
    title,
    description,
    images: "https://interdata.vn/platinum/og-image.png",
  },
};

export default async function Home() {
    const prices: Prices = await fetch(
      "https://support.interdata.vn/packages.php?gid=29&module",
      { next: { revalidate: 0} }
    )
      .then((res) => res.json())
      .catch((error) => {}
      );
    const livechat = () => {
      // @ts-ignore
      if (window.Tawk_API) {
        // @ts-ignore
        window.Tawk_API.maximize();
      }
    };
  

  return (      
    <><div>
      <Loader />
      <nav className="theme-navbar fixed top-0 left-0 right-0 z-50">
        <TopNavbar />
        <div className="container-fluid">
          <div className="nav-top flex items-center justify-between">
            <MenuMobile />
            <a href="/" className="brand flex items-center">
              <img
                src={assetPrefix + "/interdata-logo.png"}
                width={144}
                height={48}
                className="lt-img img-fluid !h-12"
                alt="InterData" />
            </a>
            <Menu />

            <div className="options md:flex align-items-center justify-content-end ml-4">
              <div className="buttons">
                <a
                  href="https://support.interdata.vn/index.php?rp=/store/vps-platinum"
                  target="_blank"
                  className="btn btn-fill-primary btn-sm btn-rounded shadow-off text-uppercase mr--sm"
                >
                  Đăng ký ngay
                </a>
              </div>
            </div>

          </div>
        </div>
      </nav>

      <header className="main-header mt-[80px]">
        <div className="container">
          <div className="row flex items-center justify-between">
            <div className="col-xl-8 text-xl-left text-center">
              <h1 className="title-1 text-uppercase mb-2 mx-xl-0 mx-auto">
              Thuê VPS Platinum 
                <br />
                Giá Rẻ Chất Lượng Cao
                <br />
       
              </h1>
              <p className="para-1 mb-2 mx-xl-0 mx-auto">
              Dịch vụ VPS Platinum được vận hành trên nền tảng CPU cao cấp nhất của Intel, thuộc dòng Platinum 8100 và 8200, được thiết kế chuyên biệt cho máy chủ và trung tâm dữ liệu doanh nghiệp. 
              <br/>
              Với hiệu năng vượt trội, các CPU này cung cấp từ 16 - 28 nhân, hoạt động trong dải tần số 2.1 - 3.8GHz, đảm bảo khả năng xử lý mượt mà ngay cả với khối lượng công việc lớn. 
              <br/>
              Dòng 8100 hỗ trợ cấu hình từ 16 - 24 nhân, trong khi dòng 8200 nâng cấp mạnh mẽ với tối đa 28 nhân, mang lại sự lựa chọn tối ưu cho những nhu cầu tính toán cao cấp.
              </p>

              <div className="notify glassy mb-3">
                <div className="icon !w-10">
                  <img
                    src={assetPrefix + "/assets/images/icons/bell.svg"}
                    className="lazy img-fluid"
                    alt="Bell" />
                </div>
                <div className="text md:!pl-0">
                  Bạn muốn tốc độ cao, chúng tôi trả lời!
                </div>
              </div>

              <div className="buttons">
                <a
                  href="#pricing-table"
                  className="btn btn-fill-primary shadow-off mr-1 mb-md-0 mb-1 rounded-lg"
                >
                  <img
                    src={assetPrefix + "/assets/images/icons/cpu.svg"}
                    className="lazy h-5 w-5 text-white mr-[10px]"
                    alt="Cpu" />
                  VPS Plans
                </a>
              </div>
            </div>

            <Consultant />
          </div>
        </div>
      </header>

      <div className="se-i text-lg-left text-center mt-20">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-6 mb-lg-0 mb-2">
              <div
                className="box"
                style={{
                  backgroundImage: "radial-gradient(circle at 67% 83%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 1%,transparent 1%, transparent 5%,transparent 5%, transparent 100%),radial-gradient(circle at 24% 80%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 27%,transparent 27%, transparent 63%,transparent 63%, transparent 100%),radial-gradient(circle at 23% 5%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 26%,transparent 26%, transparent 82%,transparent 82%, transparent 100%),radial-gradient(circle at 21% 11%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 35%,transparent 35%, transparent 45%,transparent 45%, transparent 100%),radial-gradient(circle at 10% 11%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 21%,transparent 21%, transparent 81%,transparent 81%, transparent 100%),radial-gradient(circle at 19% 61%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 20%,transparent 20%, transparent 61%,transparent 61%, transparent 100%),radial-gradient(circle at 13% 77%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 63%,transparent 63%, transparent 72%,transparent 72%, transparent 100%),radial-gradient(circle at 30% 93%, hsla(317,0%,96%,0.05) 0%, hsla(317,0%,96%,0.05) 33%,transparent 33%, transparent 82%,transparent 82%, transparent 100%),linear-gradient(90deg, rgb(22, 176, 207),rgb(103, 7, 215))",
                }}
              >
                <img
                  src={assetPrefix + "/assets/images/icons/mail.svg"}
                  className="lazy box-icon"
                  alt="Mail" />
                <div className="box-title mb-0">
                  Hỗ trợ 24/7


                </div>
              </div>
            </div>

            <div className="col-lg-3 col-6 mb-lg-0 mb-2">
              <div
                className="box"
                style={{
                  backgroundImage: "radial-gradient(circle at 29% 55%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 4%,transparent 4%, transparent 44%,transparent 44%, transparent 100%),radial-gradient(circle at 85% 89%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 51%,transparent 51%, transparent 52%,transparent 52%, transparent 100%),radial-gradient(circle at 6% 90%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 53%,transparent 53%, transparent 64%,transparent 64%, transparent 100%),radial-gradient(circle at 35% 75%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 6%,transparent 6%, transparent 98%,transparent 98%, transparent 100%),radial-gradient(circle at 56% 75%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 16%,transparent 16%, transparent 23%,transparent 23%, transparent 100%),radial-gradient(circle at 42% 0%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 3%,transparent 3%, transparent 26%,transparent 26%, transparent 100%),radial-gradient(circle at 29% 28%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 51%,transparent 51%, transparent 75%,transparent 75%, transparent 100%),radial-gradient(circle at 77% 21%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 35%,transparent 35%, transparent 55%,transparent 55%, transparent 100%),radial-gradient(circle at 65% 91%, hsla(329,0%,99%,0.05) 0%, hsla(329,0%,99%,0.05) 46%,transparent 46%, transparent 76%,transparent 76%, transparent 100%),linear-gradient(45deg, rgb(83, 91, 235),rgb(76, 11, 174))",
                }}
              >
                <img
                  src={assetPrefix + "/assets/images/icons/power.svg"}
                  className="lazy box-icon"
                  alt="Logout" />
                <div className="box-title mb-0">
                  Khởi tạo Tức thì
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div
                className="box"
                style={{
                  backgroundImage: "radial-gradient(circle at 25% 54%, rgba(18, 18, 18,0.06) 0%, rgba(18, 18, 18,0.06) 22%,transparent 22%, transparent 100%),radial-gradient(circle at 67% 98%, rgba(223, 223, 223,0.06) 0%, rgba(223, 223, 223,0.06) 52%,transparent 52%, transparent 100%),radial-gradient(circle at 7% 92%, rgba(169, 169, 169,0.06) 0%, rgba(169, 169, 169,0.06) 52%,transparent 52%, transparent 100%),radial-gradient(circle at 46% 37%, rgba(187, 187, 187,0.06) 0%, rgba(187, 187, 187,0.06) 47%,transparent 47%, transparent 100%),radial-gradient(circle at 38% 35%, rgba(57, 57, 57,0.06) 0%, rgba(57, 57, 57,0.06) 99%,transparent 99%, transparent 100%),radial-gradient(circle at 46% 86%, rgba(100, 100, 100,0.06) 0%, rgba(100, 100, 100,0.06) 60%,transparent 60%, transparent 100%),linear-gradient(90deg, rgb(57, 8, 200),rgb(240, 145, 202))",
                }}
              >
                <img
                  src={assetPrefix + "/assets/images/icons/digital.svg"}
                  className="lazy box-icon"
                  alt="Digital" />
                <div className="box-title mb-0">
                  Tốc độ Vượt trội
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div
                className="box"
                style={{
                  backgroundImage: "radial-gradient(circle at 21% 44%, rgba(23, 23, 23,0.05) 0%, rgba(23, 23, 23,0.05) 50%,rgba(109, 109, 109,0.05) 50%, rgba(109, 109, 109,0.05) 100%),radial-gradient(circle at 21% 96%, rgba(92, 92, 92,0.05) 0%, rgba(92, 92, 92,0.05) 50%,rgba(199, 199, 199,0.05) 50%, rgba(199, 199, 199,0.05) 100%),radial-gradient(circle at 25% 37%, rgba(230, 230, 230,0.05) 0%, rgba(230, 230, 230,0.05) 50%,rgba(25, 25, 25,0.05) 50%, rgba(25, 25, 25,0.05) 100%),linear-gradient(90deg, rgb(156, 48, 160),rgb(75, 105, 255))",
                }}
              >
                <img
                  src={assetPrefix + "/assets/images/icons/wishlist.svg"}
                  className="lazy box-icon"
                  alt="Wishlist" />
                <div className="box-title mb-0">
                  Tận tâm Phục vụ
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="se-ii bg-2">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-4 col-12 text-xl-left text-center mb-xl-0 mb-5">
              <h2 className="title-1 mb-1 font-800">
                <span>Tùy chọn</span>
                <br />
                <span className="primary-color">Hệ điều hành</span>
              </h2>

              <p className="para-1 mb-0">
                Hỗ trợ các hệ điều hành phổ biến nhất hiện nay.
              </p>
            </div>

            <div className="col-xl-8 col-12">
              <div className="row justify-end">
                <div className="col-lg-2 col-md-3 col-6">
                  <div className="item text-center">
                    <img
                      src={assetPrefix + "/assets/images/os/windows.png"}
                      className="lazy img-fluid"
                      alt="Windows" />
                    <div className="text mb-0">Windows</div>
                  </div>
                </div>

                <div className="col-lg-2 col-md-3 col-6">
                  <div className="item text-center">
                    <img
                      src={assetPrefix + "/assets/images/os/ubuntu.png"}
                      className="lazy img-fluid"
                      alt="Ubuntu" />
                    <div className="text mb-0">Ubuntu</div>
                  </div>
                </div>

                <div className="col-lg-2 col-md-3 col-6">
                  <div className="item text-center">
                    <img
                      src={assetPrefix + "/assets/images/os/debian.png"}
                      className="lazy img-fluid"
                      alt="Debian" />
                    <div className="text mb-0">Debian</div>
                  </div>
                </div>

                <div className="col-lg-2 col-md-3 col-6">
                  <div className="item text-center">
                    <img
                      src={assetPrefix + "/assets/images/os/centos.png"}
                      className="lazy img-fluid"
                      alt="CentOS" />
                    <div className="text mb-0">CentOS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row justify-content-center mt-20 mb-lg-0 mb-5">
        <div className="col-12 col-md-11 col-lg-10 col-xl-9 flex flex-col justify-content-center items-center">
          <h2 className="font-800 uppercase text-3xl text-center">
            Chúng tôi xuất hiện trên báo chí
          </h2>
          <div className="mt-12 mb-20 brand-logos d-flex justify-content-center align-items-center mx-n9 flex-wrap">
            <a
              href={"https://vtv.vn/cong-nghe/greencloud-hop-tac-cung-interdata-trien-khai-ha-tang-server-tai-viet-nam-20230411104845847.htm"}
              target={"_blank"}
              className="mx-9 py-7"
              rel="nofollow"
              title={"GreenCloud hợp tác cùng InterData triển khai hạ tầng Server tại Việt Nam"}

            >
              <img src={assetPrefix + "/brands/vtv.jpg"} alt="vtv" />

            </a>
            <a
              href="https://vnexpress.net/interdata-dua-giai-phap-viet-ra-thi-truong-quoc-te-4539197.html"
              title="InterData đưa giải pháp Việt ra thị trường quốc tế"
              target="_blank"
              rel="nofollow"
              className="mx-9 py-7"
            >
              <img
                src={assetPrefix + "/brands/vnexpress.svg"}
                alt="InterData đưa giải pháp Việt ra thị trường quốc tế"
                className="h-10" />
            </a>
            <a
              href="https://dantri.com.vn/suc-manh-so/interdata-ra-mat-goi-cloud-server-network-port-10gbps-tai-viet-nam-20221123162831826.htm"
              title="InterData ra mắt gói Cloud Server Network Port 10Gbps tại Việt Nam"
              target="_blank"
              rel="nofollow"
              className="mx-9 py-7"
            >
              <img
                src={assetPrefix + "/brands/dantri.svg"}
                alt="InterData ra mắt gói Cloud Server Network Port 10Gbps tại Việt Nam"
                className="h-10" />
            </a>
            <a
              href={"https://cafef.vn/interdata-tang-mien-phi-luu-tru-web-nvme-dung-luong-6gb-toc-do-mang-1gbps-20230223134836995.chn"}
              className="mx-9 py-7"
              title={"InterData tặng miễn phí lưu trữ web NVMe dung lượng 6GB, tốc độ mạng 1Gbps"}
              rel="nofollow"
            >
              <img src={assetPrefix + "/brands/cafef.svg"} alt="cafef" className="h-10" />
            </a>
            <a
              href={"https://thanhnien.vn/interdata-va-vnpt-hop-tac-chien-luoc-va-khai-thac-ha-tang-datacenter-185240701161300605.htm"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData và VNPT hợp tác chiến lược và khai thác hạ tầng Datacenter"}
            >
              <img src={assetPrefix + "/brands/thanhnien.svg"} alt="thanhnien" className="h-10" />
            </a>
            <a
              href={"https://vtcnews.vn/interdata-hop-tac-cung-eztech-phat-trien-ha-tang-server-cloud-gpu-ar872150.html"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData hợp tác cùng EZTech phát triển hạ tầng server cloud GPUr"}
            >
              <img src={assetPrefix + "/brands/vtcnews.png"} alt="VTCnews.vn" className="h-10" />
            </a>
            <a
              href={"https://www.24h.com.vn/doanh-nghiep/interdata-va-eztech-ky-ket-thoa-thuan-hop-tac-chien-luoc-cung-cap-giai-phap-ha-tang-datacenter-c849a1569291.html"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData và EZTech ký kết thỏa thuận hợp tác chiến lược cung cấp giải pháp hạ tầng Datacenter"}
            >
              <img src={assetPrefix + "/brands/24hcomvn.svg"} alt="24h" className="h-10" />
            </a>
            {/* sss */}
            <a
              href={"https://vietnamnet.vn/interdata-hop-tac-vnpt-khai-thac-ha-tang-datacenter-va-cac-dich-vu-the-manh-2301215.html"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData hợp tác VNPT khai thác hạ tầng Datacenter và các dịch vụ thế mạnh"}
            >
              <img src={assetPrefix + "/brand2/logo-bao-vietnamnet.png"} alt="vietnamnet" className="h-10" />
            </a>
            <a
              href={"https://ttvn.toquoc.vn/interdata-tang-mien-phi-luu-tru-web-nvme-dung-luong-6gb-toc-do-mang-1gbps-2023022311353656.htm"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData tặng miễn phí lưu trữ web NVMe dung lượng 6GB, tốc độ mạng 1Gbp"}
            >
              <img src={assetPrefix + "/brand2/logo-bao-to-quoc.png"} alt="bao-to-quoc" className="h-10" />
            </a>
            <a
              href={"https://baolamdong.vn/thong-tin-can-biet/202405/le-ky-ket-mou-giua-interdata-va-truong-dai-hoc-yersin-da-lat-b180e1a/"}
              className="mx-9 py-7" rel="nofollow"
              title={"Lễ ký kết MOU giữa InterData và Trường Đại học Yersin Đà Lạt"}
            >
              <img src={assetPrefix + "/brand2/logo-bao-lamdong.png"} alt="bao-lamdong" className="h-10" />
            </a>
            <a
              href={"https://thegioikinhdoanh.vn/hi-tech/interdata-tang-mien-phi-luu-tru-web-nvme-dung-luong-6gb-toc-do-mang-1gbps.html"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData tặng miễn phí lưu trữ web NVMe dung lượng 6GB, tốc độ mạng 1Gbps"}
            >
              <img src={assetPrefix + "/brand2/logo-bao-thegioikinhdoanh.png"} alt="thegioikinhdoanh" className="h-10" />
            </a>
            <a
              href={"https://nongthonviet.com.vn/interdata-va-eztech-ky-ket-thoa-thuan-hop-tac-chien-luoc-cung-cap-giai-phap-ha-tang-datacenter-1569291.ngn"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData và EZTech ký kết thỏa thuận hợp tác chiến lược cung cấp giải pháp hạ tầng Datacenter"}
            >
              <img src={assetPrefix + "/brand2/logo-bao-nongthongvietnam.jpg"} alt="nongthongvietnam" className="h-10" />
            </a>
            <a
              href={"https://www.vietnam.vn/interdata-hop-tac-vnpt-khai-thac-ha-tang-datacenter-va-cac-dich-vu-the-manh/"}
              className="mx-9 py-7" rel="nofollow"
              title={"InterData hợp tác VNPT khai thác hạ tầng Datacenter và các dịch vụ thế mạnh"}
            >
              <img src={assetPrefix + "/brand2/logo-bao-vietnam.png"} alt="vietnam" className="h-10" />
            </a>
            <div id="pricing-table"></div>
          </div>
        </div>
      </div>
      <PricingTable fptProducts={prices.products} viettelHcmProducts={[]} />
      <Features />
      <Customers />
               
      <Faq/>          
      {/* <footer className="style-1">
      <div className="container">
        <div className="content pb-10">
          <div className="row justify-content-center align-items-start">
            <div className="links-container">
              <div className="foot_info col-lg-4">
                <div className="logo mb-3">
                  <img
                    src={assetPrefix +"/LogoNewSlogan-09.png"}
                    alt="InterData"
                    className="w-40"
                  />
                </div>
                <div className="text mb-4">
                  INTER GROUP JOINT STOCK COMPANY
                </div>
                <ul className="mb-4">
                  <li className="flex">
                    <HomeIcon className="w-5 h-5 mr-2" />
                    <span>
                      Trụ sở chính:{" "}
                      <br />
                      <a href="https://maps.app.goo.gl/ZxSPDiAQerFgVw5RA" rel="nofollow">
                        48 Nguyễn Thị Huỳnh, Phường 11, Quận Phú Nhuận,
                         Thành phố Hồ Chí Minh
                      </a>
                    </span>
                  </li>
                  <li className="flex">
                    <HomeIcon className="w-5 h-5 mr-2" />
                    <span>
                      VPGD:{" "}
                      <br />
                      <a href="https://maps.app.goo.gl/JdnrU5N9xWYKShqt5" rel="nofollow">
                        Tầng G, Số 211 Đường số 5, Khu Đô Thị Lakeview City,
                        Phường An Phú, Thành phố Thủ Đức, Thành phố Hồ Chí
                        Minh
                      </a>
                    </span>
                  </li>
                  <li className="flex">
                    <DevicePhoneMobileIcon className="w-5 h-5 mr-2" />
                    <a href="tel:1900636822">
                      <span>1900.63.68.22</span>
                    </a>
                  </li>
                  <li className="flex">
                    <EnvelopeIcon className="w-5 h-5 mr-2" />
                    <a href="mailto:Info@interdata.vn">
                      <span>info@interdata.vn</span>
                    </a>
                  </li>
                  <li className="flex">
                    <EnvelopeIcon className="w-5 h-5 mr-2" />
                    <a href="mailto:support@interdata.vn">
                      <span>support@interdata.vn</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="links col-lg-2">
                <div className="cont">
                  <p className="link_title">Dịch vụ</p>
                  <ul className="mb-4 space-y-4 mb-4">
                      <li>
                        <a href="https://interdata.vn/thue-vps/" >Thuê VPS</a>
                      </li>
                      <li>
                        <a href="https://interdata.vn/cloud-server/" >Cloud Server</a>
                      </li>
                      <li>
                        <a href="https://interdata.vn/thue-hosting/">Hosting</a>
                      </li>
                      <li>
                        <a href="https://interdata.vn/vietnam-dedicated-server" >Thuê máy chủ</a>
                      </li>
                      <li>
                        <a href="https://interdata.vn/vietnam-co-location">Chỗ đặt máy chủ</a>
                      </li>
                    </ul>
                </div>
              </div>
              <div className="links col-lg-2">
                <div className="cont">
                  <p className="link_title">Thông tin</p>
                  <ul>
                    <li>
                      <a href="/about-us" rel="nofollow">Giới thiệu</a>
                    </li>
                    <li>
                      <a href="/contact" rel="nofollow">Liên hệ</a>
                    </li>
                    <li>
                      <a href="/blog">Blog</a>
                    </li>
                    <li>
                      <a href="/blog/khuyen-mai/" rel="nofollow">Khuyến mãi</a>
                    </li>
                    <li>
                      <a href="/blog/su-kien/" rel="nofollow">Sự kiện</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="links col-lg-2">
                <div className="cont">
                  <p className="link_title">Chính sách</p>
                  <ul>
                    <li>
                      <a href="/privacy-policy" rel="nofollow">Chính sách bảo mật</a>
                    </li>
                    <li>
                      <a href="/gdpr" rel="nofollow">GDPR</a>
                    </li>
                    <li>
                      <a href="/terms-and-condition" rel="nofollow">Điều khoản sử dụng</a>
                    </li>
                    <li>
                      <a href="/service-level-agreement" rel="nofollow">Cam kết dịch vụ</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="links col-lg-2">
                <div className="cont">
                  <p className="link_title">Đối tác</p>
                  <ul>
                    <li>#CODETAY</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center !text-gray-100">
            served with <HeartIcon className="w-4 h-4 text-red-700 inline-block align-middle" /> by xvps
          </div>
        </div>
      </div>
      <img src={assetPrefix +"/foot_l.png"} alt="" className="foot_l" />
     
      <img src={assetPrefix + "/foot_r.png"} alt="" className="foot_r" />
    </footer> */}
    </div>
    <Footer /></>
  );
}
