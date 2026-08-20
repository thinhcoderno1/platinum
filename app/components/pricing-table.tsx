"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { Product } from "@/types";
import { assetPrefix } from "@/lib/asset-prefix";

const numberFormat = (number: any) => {
  return new Intl.NumberFormat("vi-VN").format(parseFloat(number));
};

const TABS = [
  { key: "fpt", label: "VPS Platinum FPT" },
  { key: "viettel-hcm", label: "VPS Platinum Viettel HCM" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function filterProducts(products: Product[]) {
  return products.filter((product) => {
    if (product.name.includes("HN")) return false;
    if (product.slug.split("-")[0] === "custom") return false;
    return true;
  });
}

function PlanGrid({ products }: { products: Product[] }) {
  const visibleProducts = filterProducts(products);

  if (visibleProducts.length === 0) {
    return (
      <div className="pricing-unavailable">
        Bảng giá đang được đồng bộ. Vui lòng tải lại trang hoặc xem giá tại hệ
        thống đăng ký InterData.
      </div>
    );
  }

  return (
    <div className="row mx-xl-0">
      {visibleProducts.map((product) => (
        <div key={product.slug} className="col-xl-3 col-md-6 mb-xl-0 mb-2 px-xl-0">
          <div className="plan">
            <div className="plan-head">
              <h3 className="plan-name">{product.name}</h3>
              <p className="plan-para text-sm !text-gray-500">
                Dùng thử miễn phí, hoàn tiền nếu không phù hợp.
              </p>
            </div>

            <div className="plan-price">
              <div className="price">
                {numberFormat(product.pricing.VND.monthly)}đ
              </div>

              <p className="price-comment">/ tháng</p>
            </div>

            <div className="actions">
              <a
                href={product.product_url}
                className="btn btn-fill-primary btn-sm shadow-off w-100 rounded-xl !shadow-xl"
                target="_blank"
                rel="nofollow"
                title={product.name}
              >
                Đăng ký
              </a>
            </div>

            <div className="group">
              <ul
                className="list list-unstyled"
                dangerouslySetInnerHTML={{
                  __html:
                    `<li><img src="${assetPrefix}/assets/images/pages/shared-hosting/check-circle.svg" class="lazy img-fluid" alt="Icon" />` +
                    product.description
                      .replace(/<\/?[^>]+(>|$)/g, "\r\n")
                      .replace(
                        /(\r\n|\r|\n)/g,
                        `</li><li><img src="${assetPrefix}/assets/images/pages/shared-hosting/check-circle.svg" class="lazy img-fluid" alt="Icon" />`,
                      ) +
                    "</li>",
                }}
              ></ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Component({
  fptProducts,
  viettelHcmProducts,
}: {
  fptProducts: Product[];
  viettelHcmProducts: Product[];
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("viettel-hcm");

  return (
    <section id="pricing-table" className="se-iii pb-90 pt-90 current-pricing-section">
      <div className="container">
        <div className="se-head">
          <span className="section-kicker">Pricing Table</span>
          <h2 className="se-title-2 font-800">
            Bảng Giá VPS Platinum Giá Rẻ 2026
          </h2>
          <p>
            Giá và cấu hình lấy trực tiếp từ hệ thống InterData. Kiểm tra chu kỳ,
            tổng thanh toán và thông tin sản phẩm tại trang đăng ký.
          </p>
        </div>

        <div className="pricing-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              className={`pricing-tab${activeTab === tab.key ? " is-active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="plans mb-xl-4 mb-2">
          {activeTab === "fpt" ? (
            <PlanGrid products={fptProducts} />
          ) : (
            <PlanGrid products={viettelHcmProducts} />
          )}
        </div>

        <div className="se-footer d-flex align-items-center justify-content-center flex-wrap">
          <div className="line d-flex align-items-center justify-content-start">
            <img
              src={assetPrefix + "/assets/images/icons/check-circle.svg"}
              className="lazy icon img-fluid"
              alt="Check"
            />
            <span className="text">Full Root Access</span>
          </div>

          <div className="line d-flex align-items-center justify-content-start">
            <img
              src={assetPrefix + "/assets/images/icons/check-circle.svg"}
              className="lazy icon img-fluid"
              alt="Check"
            />
            <span className="text">SLA 99.9%</span>
          </div>

          <div className="line d-flex align-items-center justify-content-start">
            <img
              src={assetPrefix + "/assets/images/icons/check-circle.svg"}
              className="lazy icon img-fluid"
              alt="Check"
            />
            <span className="text">Private IPv4</span>
          </div>
        </div>
      </div>
    </section>
  );
}
