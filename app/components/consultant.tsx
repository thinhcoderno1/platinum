"use client";
import { useState } from "react";

export default function Component() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const livechat = () => {
    if (!name || !email) {
      return;
    }

    // @ts-ignore
    if (window.Tawk_API) {
      // @ts-ignore
      window.Tawk_API.setAttributes({
        name,
        email,
      });

      // @ts-ignore
      window.Tawk_API.maximize();
    }
  };

  return (
    <div className="col-xl-4 d-xl-block d-none">
      <div className="form-container" id="form-container">
        <div className="header-form ml-auto" id="header-form">
          <div className="form-title mb-2">
            Đăng ký trải nghiệm ngay với 07 ngày hoàn tiền
          </div>

          <div className="inputs">
            <label htmlFor="email" className="form-label">
              <input
                type="text"
                name="name"
                className="glassy"
                placeholder="Họ và tên"
                autoComplete="off"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label htmlFor="password" className="form-label">
              <input
                type="email"
                name="email"
                className="glassy"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-fill-success shadow-off w-100 font-500 my-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
            onClick={livechat}
          >
            Tư vấn cho tôi
          </button>


          <div className="form-comment mt-1">
            Chính sách hoàn tiền nếu không hài lòng với chất lượng dịch vụ mà
            không yêu cầu bất kỳ lý do gì.
          </div>
        </div>
      </div>
    </div>
  );
}
