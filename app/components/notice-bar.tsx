/* eslint-disable @next/next/no-img-element */
import { assetPrefix } from "@/lib/asset-prefix";

export default function Component() {
  return (
    <div className="notices-bar" id="notices-bar">
      <div className="container-fluid">
        <div className="content">
          <p className="text">
            HostX Special Deals! Save 75% on all Shared Hosting Plans &amp;
            Locations
          </p>

          <a href="#" className="action-btn">
            Buy Now
          </a>

          <div className="close-btn" id="close-notices-bar-btn">
            <img
              src={assetPrefix + "/assets/images/templates/navbar/close.png"}
              className="img-fluid"
              alt="Down Arrow"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
