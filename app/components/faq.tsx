"use client";

import { useState } from "react";

const faqs = [
  ["VPS Platinum là gì?", "VPS Platinum là máy chủ ảo vận hành trên nền tảng CPU Intel Xeon Platinum. Mỗi gói được cấp vCPU, RAM và dung lượng riêng qua công nghệ ảo hóa KVM, đồng thời có IPv4 riêng và quyền quản trị hệ thống."],
  ["VPS Platinum phù hợp với nhu cầu nào?", "Dịch vụ phù hợp để chạy website, WordPress, API, database, môi trường development, ứng dụng doanh nghiệp, automation và các tác vụ cần hoạt động liên tục. Cấu hình phù hợp còn tùy lượng truy cập, stack phần mềm và mức tài nguyên thực tế."],
  ["Nên chọn gói VPS Platinum bao nhiêu CPU và RAM?", "Hãy dựa trên CPU, RAM, dung lượng và lưu lượng của hệ thống hiện tại, sau đó cộng thêm biên dự phòng cho giờ cao điểm. Nếu chưa có số liệu, bạn nên mô tả website, phần mềm, số người dùng và mức truy cập để được tư vấn cấu hình khởi điểm."],
  ["Giá hiển thị là theo tháng hay theo chu kỳ thanh toán?", "Mỗi bảng giá ghi rõ đơn vị và chu kỳ tương ứng. Khối Best Plans thường áp dụng chu kỳ dài, còn bảng giá hiện tại có thể hiển thị theo kỳ riêng. Hãy kiểm tra tổng tiền, thời hạn sử dụng và điều kiện ưu đãi tại trang đăng ký trước khi thanh toán."],
  ["Giá gia hạn VPS Platinum có giống giá đăng ký không?", "Giá ưu đãi và giá gia hạn có thể phụ thuộc chương trình và chu kỳ thanh toán. Thông tin tại giỏ hàng ở thời điểm đặt dịch vụ là căn cứ cần kiểm tra; nếu chưa rõ, hãy gửi ticket hoặc liên hệ tư vấn trước khi mua."],
  ["VPS Platinum hỗ trợ những hệ điều hành nào?", "Bạn có thể chọn các hệ điều hành phổ biến thuộc Linux, Ubuntu hoặc Windows Server tùy template đang có trên hệ thống. Một số phiên bản hoặc ứng dụng có yêu cầu tài nguyên riêng nên cần đối chiếu cấu hình tối thiểu trước khi cài."],
  ["Giá VPS đã bao gồm bản quyền Windows Server chưa?", "Không nên mặc định giá VPS đã bao gồm license Windows. Hệ thống có thể cung cấp Windows Server Evaluation để triển khai ban đầu; nếu dùng lâu dài, bạn cần kiểm tra và trang bị giấy phép phù hợp theo quy định của Microsoft."],
  ["Mỗi VPS Platinum có IPv4 riêng không?", "Có, mỗi VPS Platinum được cấp một địa chỉ IPv4 riêng. Nếu cần thêm IP, bạn nên liên hệ InterData để kiểm tra điều kiện kỹ thuật, mục đích sử dụng và chi phí tại thời điểm đăng ký."],
  ["Băng thông không giới hạn có nghĩa là tốc độ không giới hạn?", "Không. Unlimited Bandwidth Monthly nghĩa là không giới hạn tổng dung lượng truyền tải theo tháng. Tốc độ kết nối vẫn chịu giới hạn network port của gói, tải máy chủ, tuyến mạng và vị trí người truy cập."],
  ["VPS Platinum có đảm bảo uptime 99.9% không?", "Dịch vụ được vận hành với mục tiêu uptime 99.9%. Chỉ số này phản ánh tính sẵn sàng của hạ tầng, không loại trừ lỗi do mã nguồn, cấu hình, database, plugin hoặc thao tác quản trị trên VPS."],
  ["Anti-DDoS bảo vệ VPS đến mức nào?", "Hệ thống có lớp Anti-DDoS hỗ trợ phát hiện và giảm thiểu lưu lượng tấn công. Hiệu quả phụ thuộc quy mô và hình thức tấn công; Anti-DDoS không thay thế firewall, cập nhật bảo mật, WAF hoặc việc bảo vệ tài khoản quản trị."],
  ["Dữ liệu VPS Platinum được backup như thế nào?", "InterData thực hiện backup định kỳ theo chính sách dịch vụ. Trước khi mua, bạn nên xác nhận lịch sao lưu, thời gian lưu và quy trình khôi phục. Dữ liệu quan trọng vẫn cần thêm bản backup độc lập ngoài VPS."],
  ["Tôi có được toàn quyền root hoặc Administrator không?", "Có. VPS cung cấp quyền quản trị để cài đặt và tùy chỉnh hệ thống. Quyền cao nhất cũng đi kèm trách nhiệm bảo mật: nên đổi mật khẩu, dùng SSH key, giới hạn cổng, cập nhật hệ điều hành và chỉ cấp quyền cần thiết."],
  ["Có thể nâng cấp VPS Platinum mà không đổi dịch vụ không?", "Bạn có thể yêu cầu nâng cấp CPU, RAM hoặc dung lượng lên gói phù hợp hơn. Khả năng gián đoạn và thời gian xử lý phụ thuộc loại tài nguyên, hệ điều hành và phương án nâng cấp; nên xác nhận trước khi thực hiện trên hệ thống đang chạy."],
  ["InterData có hỗ trợ chuyển dữ liệu từ VPS cũ không?", "Bạn có thể liên hệ đội ngũ hỗ trợ để kiểm tra phạm vi chuyển dữ liệu. Hãy chuẩn bị quyền truy cập VPS cũ, dung lượng cần chuyển, stack đang dùng và thời gian bảo trì dự kiến; luôn tạo backup trước khi đổi DNS."],
  ["Sau khi thanh toán, tôi nhận và quản lý VPS như thế nào?", "Thông tin dịch vụ và tài khoản quản trị được gửi theo quy trình kích hoạt của hệ thống. Bạn có thể dùng bảng quản trị để thực hiện các thao tác cơ bản và gửi ticket cho đội ngũ hỗ trợ 24/7 nếu cần kiểm tra kỹ thuật."],
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="content-section faq-section">
      <div className="container mx-auto px-4 py-8">
        <div className="se-head">
          <span className="section-kicker">Giải đáp trước khi đặt hàng</span>
          <h2 className="se-title-2 font-800">Câu Hỏi Thường Gặp</h2>
          <p>
            16 câu hỏi tập trung vào cấu hình, chi phí, bản quyền, backup và vận
            hành — những điểm nên làm rõ trước khi thuê VPS Platinum.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            return (
              <article className="faq-item" key={question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${index}`}
                  className={`faq-answer ${isOpen ? "is-open" : ""}`}
                >
                  <p>{answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
