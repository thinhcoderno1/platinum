"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Product } from "@/types";
import { assetPrefix } from "@/lib/asset-prefix";

const parsePrice = (value?: string) => {
  const parsed = Number.parseFloat(value || "");
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const numberFormat = (value?: string) => {
  const parsed = parsePrice(value);
  return parsed !== null
    ? new Intl.NumberFormat("vi-VN").format(parsed)
    : "Liên hệ";
};

const cleanDescription = (description: string) =>
  description
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

// Giá gốc (chưa giảm) theo bảng giá gốc Inter Platinum, dùng để hiển thị gạch ngang so sánh với giá Hot Deals.
const ORIGINAL_PRICES: Record<string, Partial<Record<"annually" | "biennially" | "triennially", number>>> = {
  "INTER PLATINUM 1": { annually: 3093600, biennially: 5896800, triennially: 8409600 },
  "INTER PLATINUM 2": { annually: 7908000, biennially: 15144000, triennially: 21708000 },
  "INTER PLATINUM 3": { annually: 15132000, biennially: 28776000, triennially: 40932000 },
};

const CYCLE_TABS = [
  { key: "monthly", label: "1 Tháng", suffix: "đ / tháng" },
  { key: "quarterly", label: "3 Tháng", suffix: "đ / quý" },
  { key: "semiannually", label: "6 Tháng", suffix: "đ / 6 tháng" },
  { key: "annually", label: "12 Tháng", suffix: "đ / năm" },
  { key: "biennially", label: "24 Tháng", suffix: "đ / 2 năm" },
  { key: "triennially", label: "36 Tháng", suffix: "đ / 3 năm" },
] as const;

type CycleKey = (typeof CYCLE_TABS)[number]["key"];

export default function BestPlans({ products }: { products: Product[] }) {
  const availableCycles = CYCLE_TABS.filter((tab) =>
    products.some((product) => parsePrice(product.pricing?.VND?.[tab.key]) !== null),
  );

  const [activeCycle, setActiveCycle] = useState<CycleKey>(() => {
    const hasAnnually = availableCycles.some((tab) => tab.key === "annually");
    return hasAnnually ? "annually" : availableCycles[0]?.key ?? "annually";
  });

  const activeSuffix =
    availableCycles.find((tab) => tab.key === activeCycle)?.suffix ?? "đ / năm";

  return (
    <section id="best-plans" className="best-plans-section content-section">
      <div className="container">
        <div className="se-head">
          <span className="section-kicker">Inter Platinum Series 2026</span>
          <h2 className="se-title-2 font-800">
            Hot Deals VPS Platinum
          </h2>
          <p>
            Cấu hình và giá ưu đãi được cập nhật trực tiếp từ hệ thống
            InterData. Chọn gói theo quy mô workload, sau đó kiểm tra lại chu kỳ
            thanh toán tại trang đăng ký.
          </p>
        </div>
        {availableCycles.length > 1 && (
          <div className="pricing-tabs" role="tablist">
            {availableCycles.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeCycle === tab.key}
                className={`pricing-tab${activeCycle === tab.key ? " is-active" : ""}`}
                onClick={() => setActiveCycle(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
        {products.length > 0 ? (
          <div className="row justify-content-center best-plan-grid">
            {products.map((product, index) => (
              <div key={product.slug} className="col-xl-4 col-md-6 mb-3">
                <article className={`best-plan-card ${index === 1 ? "is-featured" : ""}`}>
                  {index === 1 && <span className="featured-label">Được chọn nhiều</span>}
                  {/* <span className="plan-campaign">Ưu đãi 2026</span> */}
                  <h3>{product.name}</h3>
                  {(() => {
                    const originalPrice =
                      ORIGINAL_PRICES[product.name]?.[
                        activeCycle as "annually" | "biennially" | "triennially"
                      ];
                    const currentPrice = parsePrice(product.pricing?.VND?.[activeCycle]);
                    const showOriginal =
                      originalPrice !== undefined &&
                      currentPrice !== null &&
                      originalPrice > currentPrice;

                    return showOriginal ? (
                      <div className="best-plan-price-original">
                        {new Intl.NumberFormat("vi-VN").format(originalPrice)}
                        {activeSuffix}
                      </div>
                    ) : null;
                  })()}
                  <div className="best-plan-price">
                    {numberFormat(product.pricing?.VND?.[activeCycle])}
                    <span>{activeSuffix}</span>
                  </div>
                  <ul>
                    {cleanDescription(product.description).map((spec) => (
                      <li key={spec}>
                        <img
                          src={assetPrefix + "/assets/images/icons/check-circle.svg"}
                          alt=""
                        />
                        {spec}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={product.product_url}
                    target="_blank"
                    rel="nofollow"
                    className="btn btn-fill-primary btn-sm shadow-off w-100 rounded-xl"
                  >
                    Đăng ký ngay
                  </a>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <div className="pricing-unavailable">
            Bảng giá ưu đãi đang được đồng bộ. Bạn có thể xem cấu hình và giá
            mới nhất tại{" "}
            <a
              href="https://support.interdata.vn/index.php?rp=/store/inter-platinum-series-2026"
              target="_blank"
              rel="nofollow"
            >
              hệ thống đăng ký InterData
            </a>
            .
          </div>
        )}
      </div>
    </section>
  );
}
