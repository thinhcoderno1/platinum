/* eslint-disable @next/next/no-img-element */
import { HomeIcon, HeartIcon } from "@heroicons/react/24/solid";
import { assetPrefix } from "@/lib/asset-prefix";
export default function Footer() {
  return (
    <>
      <footer className="style-1">
        <div>
          <div className="content pb-10">
            <div className="row align-items-start">
              <div className="links-container">
                <div className="col-lg-3">
                  <div className="logo mb-1">
                    <img
                      src={assetPrefix + "/LogoNewSlogan-09.png"}
                      alt="InterData"
                      className="w-40"
                    />
                  </div>
                  <div className="text mb-2 ">CÔNG TY CỔ PHẦN INTER GROUP</div>
                  <ul className="mb-4">
                    {/* <li className="flex">
                      
                      VPĐD:{" "}
                      <span>
                        &nbsp;
                        <a
                          href="https://maps.app.goo.gl/ZxSPDiAQerFgVw5RA"
                          rel="nofollow"
                        >
                          240 Nguyễn Đình Chính, P. Phú Nhuận, TP. Hồ Chí Minh
                        </a>
                      </span>
                    </li> */}
                    <li className="flex">
                      {/* <HomeIcon className="w-5 h-5 mr-2" /> */}
                      VPGD:{" "}
                      <span>
                        &nbsp;
                        <a
                          href="https://maps.app.goo.gl/JdnrU5N9xWYKShqt5"
                          rel="nofollow"
                        >
                          211 Đường số 5, P. Bình Trưng, 
                          TP. Hồ Chí Minh
                        </a>
                      </span>
                    </li>
                    <li className="flex">
                      MST: 0316918910 
                    </li>
                    {/* <li className="flex">
                      <span>Mã ĐDKD: 0001</span>
                    </li>
                    <li className="flex">
                      Điện thoại: &nbsp;
                      <a href="tel:1900636822" rel="nofollow">
                        <span>1900636822</span>
                      </a>
                    </li>
                    <li className="flex">
                      Website: &nbsp;
                      <a href="https://interdata.vn/" rel="nofollow">
                        <span> Interdata.vn</span>
                      </a>
                    </li> */}
                  </ul>
                </div>

                <div className="links col-lg-2">
                  <div className="cont">
                    <p className="link_title">Dịch vụ</p>
                    <ul className="mb-4 space-y-4 mb-4">
                      <li>
                        <a href="https://interdata.vn/vietnam-co-location">
                          Thuê chỗ đặt máy chủ
                        </a>
                      </li>
                       <li>
                        <a href="https://interdata.vn/vietnam-dedicated-server">
                          Thuê máy chủ
                        </a>
                      </li>
                      <li>
                        <a href="https://interdata.vn/cloud-server/">
                          Thuê Cloud Server
                        </a>
                      </li>
                       <li>
                        <a href="https://interdata.vn/thue-vps/">Thuê VPS</a>
                      </li>
                      <li>
                        <a href="https://interdata.vn/thue-hosting/">
                          {" "}
                          Thuê Hosting
                        </a>
                      </li>
                      <li>
                        <a href="https://support.interdata.vn/cart.php?a=add&domain=register">
                          {" "}
                          Đăng ký tên miền
                        </a>
                      </li>
                     
                    </ul>
                  </div>
                </div>
                <div className="links">
                  <div className="cont">
                    <p className="link_title">Thông tin</p>
                    <ul>
                      <li>
                        <a href="/blog">Blog</a>
                      </li>
                      <li>
                        <a href="/about-us" rel="nofollow">
                          Giới thiệu
                        </a>
                      </li>
                      <li>
                        <a href="/contact" rel="nofollow">
                          Liên hệ
                        </a>
                      </li>
                      <li>
                        <a href="/blog/khuyen-mai/" rel="nofollow">
                          Khuyến mãi
                        </a>
                      </li>
                      <li>
                        <a href="/blog/su-kien/" rel="nofollow">
                          Sự kiện
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="links col-lg-2">
                  <div className="cont">
                    <p className="link_title">Chính sách</p>
                    <ul>
                      {/* <li>
                        <a href="/chinh-sach-bao-hanh" rel="nofollow">
                          Chính sách bảo hành
                        </a>
                      </li> */}
                      <li>
                        <a href="/privacy-policy" rel="nofollow">
                          Chính sách bảo mật
                        </a>
                      </li>
                      <li>
                        <a href="/chinh-sach-xu-ly-khieu-nai" rel="nofollow">
                          Chính sách xử lý khiếu nại{" "}
                        </a>
                      </li>

                      <li>
                        <a href="/service-level-agreement" rel="nofollow">
                          Cam kết dịch vụ
                        </a>
                      </li>
                      <li>
                        <a href="/terms-and-condition" rel="nofollow">
                          Điều khoản sử dụng
                        </a>
                      </li>
                      {/* <li>
                        <a href="/gdpr" rel="nofollow">
                          GDPR
                        </a>
                      </li> */}
                      <li>
                        <a href="/hinh-thuc-thanh-toan" rel="nofollow">
                          Hình thức thanh toán
                        </a>
                      </li>
                      <li>
                        <a href="/huong-dan-thanh-toan-vnpay" rel="nofollow">
                          Hướng dẫn thanh toán trên VNPAY
                        </a>
                      </li>
                      <li>
                        <a href="/refund-policy" rel="nofollow">
                          Quy định đổi trả và hoàn trả tiền
                        </a>
                      </li>
                      <li>
                        <a href="/quy-dinh-su-dung-ten-mien" rel="nofollow">
                          Quy định sử dụng tên miền
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="links col-lg-2">
                  <div className="cont">
                    <p className="link_title">Câu hỏi thường gặp</p>
                    <ul>
                      <li>
                        <a
                          href="/blog/huong-dan-gui-yeu-cau-ho-tro-tai-interdata/"
                          rel="nofollow"
                        >
                          Hướng dẫn gửi tickets hỗ trợ
                        </a>
                      </li>
                      <li>
                        <a
                          href="/blog/thay-doi-thong-tin-quan-tri-interdata/"
                          rel="nofollow"
                        >
                          Hướng dẫn thay đổi thông tin tải khoản quản lý dịch vụ
                        </a>
                      </li>
                      <li>
                        <a
                          href="/blog/huong-dan-dang-ky-ten-mien-tai-interdata/"
                          rel="nofollow"
                        >
                          Hướng dẫn đăng ký Domain
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="text-center !text-gray-100">
              served with{" "}
              <HeartIcon className="w-4 h-4 text-red-700 inline-block align-middle" />{" "}
              by xvps
            </div> */}
          </div>
        </div>
        <img
          src={assetPrefix + "/assets/footer/foot_l.png"}
          alt=""
          className="foot_l"
        />

        <img
          src={assetPrefix + "/assets/footer/foot_r.png"}
          alt=""
          className="foot_r"
        />
      </footer>
    </>
  );
}

