"use client";
import { useState } from 'react';

const faqs = {
  left: [
    {
      question: `VPS Platinum NVMe là gì?`,
      answer: `VPS Platinum NVMe là một loại dịch vụ <a href="https://interdata.vn/thue-vps/" class="text-blue-500 underline">thuê VPS</a> (Virtual Private Server - VPS) sử dụng công nghệ lưu trữ NVMe (Non-Volatile Memory Express) để cung cấp hiệu suất lưu trữ vượt trội so với các loại lưu trữ truyền thống như HDD hoặc SSD SATA.`,
    },
    {
      question: `Những lợi ích khi sử dụng VPS Platinum NVMe?`,
      answer: `Những lợi ích khi sử dụng VPS Platinum NVMe:
      <br>
      - Hiệu suất lưu trữ cao: NVMe sử dụng giao diện kết nối PCIe, mang lại tốc độ đọc/ghi dữ liệu nhanh hơn rất nhiều so với các chuẩn lưu trữ cũ. Điều này giúp tăng cường hiệu suất của các ứng dụng đòi hỏi xử lý dữ liệu nhanh chóng.
      <br>
      - Độ trễ thấp: Với tốc độ truy cập dữ liệu nhanh và độ trễ thấp, VPS sử dụng NVMe phù hợp cho các ứng dụng yêu cầu phản hồi nhanh như cơ sở dữ liệu, dịch vụ web có lượng truy cập lớn, và các ứng dụng phân tích thời gian thực.
      <br>
      - Độ tin cậy cao: NVMe có độ bền cao và ít gặp sự cố hơn, giúp đảm bảo tính ổn định và liên tục của các dịch vụ và ứng dụng chạy trên máy chủ ảo.
      <br>
      - Tối ưu hóa tài nguyên: VPS Platinum NVMe giúp tối ưu hóa việc sử dụng tài nguyên hệ thống, từ đó nâng cao hiệu suất tổng thể của máy chủ ảo.
      <br>
      - Khả năng mở rộng: Dễ dàng mở rộng tài nguyên như dung lượng lưu trữ, CPU và RAM để đáp ứng nhu cầu tăng trưởng của doanh nghiệp.
      <br>
      - Bảo mật cao: Các dịch vụ VPS thường đi kèm với các tính năng bảo mật tiên tiến, giúp bảo vệ dữ liệu và ứng dụng khỏi các mối đe dọa an ninh mạng.`,
    },
    {
      question: `VPS Platinum NVMe tại InterData hỗ trợ hệ điều hành nào?`,
      answer: `InterData hỗ trợ VPS Platinum NVMe trên các hệ điều hành như: Windows Server, Linux`,
    },
    {
      question: `VPS Platinum NVMe tại InterData có dễ sử dụng không?`,
      answer: `Có. InterData cung cấp giao diện quản lý trực quan và dễ sử dụng, giúp bạn quản lý VPS dễ dàng.`,
    },
    {
      question: `Khi sử dụng VPS Platinum NVMe thì InterData có hỗ trợ 24/7 không?`,
      answer: `Có. Đội ngũ hỗ trợ kỹ thuật của InterData làm việc 24/7 để hỗ trợ khách hàng mọi lúc.`,
    },
    {
      question: `Nếu tôi chưa bao giờ sử dụng VPS trước đây, tôi có thể đăng ký VPS Platinum NVMe tại InterData không?`,
      answer: `Có. InterData cung cấp đầy đủ tài liệu hướng dẫn và hướng dẫn từng bước để giúp khách hàng dễ dàng thiết lập và sử dụng VPS.`,
    },
  ],
  right: [
    {
      question: `Có thể nâng cấp VPS Platinum NVMe lên cấu hình cao hơn không?`,
      answer: `Có. Bạn có thể dễ dàng nâng cấp VPS Platinum NVMe lên cấu hình cao hơn hoặc chuyển đổi sang các gói dịch vụ khác như: 
      <a href="https://interdata.vn/vps-gold-nvme-10gbps" class="text-blue-500 underline">VPS Gold NVMe 10Gbps</a>, 
      <a href="https://interdata.vn/vps-gold-enterprise-1gbps" class="text-blue-500 underline">VPS Gold Enterprise 1Gbps</a>, 
      <a href="https://interdata.vn/vps-premium-nvme" class="text-blue-500 underline">VPS Premium</a>, 
      <a href="https://interdata.vn/vps-linux" class="text-blue-500 underline">VPS Linux</a>, 
      <a href="https://interdata.vn/vps-windows-enterprise" class="text-blue-500 underline">VPS Windows</a> bất kỳ lúc nào.`,
    },
    {
      question: `Dịch vụ VPS Platinum NVMe của InterData có đảm bảo uptime không?`,
      answer: `Có. InterData cung cấp đảm bảo uptime 99,9% cho dịch vụ VPS Platinum NVMe.`,
    },
    {
      question: `Tôi có thể liên hệ với ai để được hỗ trợ VPS Platinum NVMe?`,
      answer: `Các khách hàng có thể liên hệ với đội ngũ InterData trên: Ticket, Email, Hotline, Fanpage Facebook... mọi lúc mọi nơi.`,
    },
    {
      question: `VPS Platinum NVMe có triển khai nhanh chóng không?`,
      answer: `Có. VPS Platinum NVMe được triển khai nhanh chóng, cho phép khách hàng thiết lập và chạy trong vài phút.`,
    },
    {
      question: `Dịch vụ VPS Platinum NVMe có được sao lưu không?`,
      answer: `Có. Các bản sao lưu thường xuyên được thực hiện để đảm bảo dữ liệu của khách hàng được bảo vệ khỏi việc mất mát dữ liệu.`,
    },
    {
      question: `Tôi có thể mở rộng quy mô VPS Platinum NVMe khi cần không?`,
      answer: `Có. Khách hàng có thể mở rộng quy mô VPS Platinum NVMe theo nhu cầu của doanh nghiệp bằng cách nâng cấp tài nguyên như CPU, RAM và dung lượng lưu trữ.`,
    },
    {
      question: `InterData có hỗ trợ dùng thử VPS Platinum NVMe và hoàn tiền không?`,
      answer: `InterData hỗ trợ khách hàng dùng thử VPS Platinum NVMe 07 ngày, hoàn tiền nếu không phù hợp.`,
    },
  ],
};

const FAQ = () => {
  const [openIndexLeft, setOpenIndexLeft] = useState(null);
  const [openIndexRight, setOpenIndexRight] = useState(null);

  const toggleLeft = (index:any) => {
    setOpenIndexLeft(openIndexLeft === index ? null : index);
  };

  const toggleRight = (index:any) => {
    setOpenIndexRight(openIndexRight === index ? null : index);
  };

  return (
    
    <div className="container mx-auto px-4 py-8">
       <h2 className="text-center font-600 uppercase text-3xl m-10">
             Các câu hỏi thường gặp
        </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          
          {faqs.left.map((faq, index) => (
            <div key={index} className="mb-6 border-b border-gray-300">
              <h3
                className="font-semibold mb-2 cursor-pointer flex justify-between items-center"
                onClick={() => toggleLeft(index)}
              >
                {faq.question}
                <span className="text-2xl">
                  {openIndexLeft === index ? '-' : '+'}
                </span>
              </h3>
              {openIndexLeft === index && (
                <p
                  className="text-gray-700"
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                ></p>
              )}
            </div>
          ))}
        </div>
        <div>
          {faqs.right.map((faq, index) => (
            <div key={index} className="mb-6 border-b border-gray-300">
              <h3
                className=" font-semibold mb-2 cursor-pointer flex justify-between items-center"
                onClick={() => toggleRight(index)}
              >
                {faq.question}
                <span className="text-2xl">
                  {openIndexRight === index ? '-' : '+'}
                </span>
              </h3>
              {openIndexRight === index && (
                <p
                  className="text-gray-700"
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                ></p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
