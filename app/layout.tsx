import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
const font = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "InterData",
  description: "Hạ tầng máy chủ và dịch vụ VPS tại Việt Nam.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <script
          id="ggTagManager"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MMT983V3');
            `,
          }}
        />
        <script
          id="ggTag"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W5ST9ZZQ');
            `,
          }}
        />
        <Script
          id="productld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Service",
              name: "Thuê VPS Platinum InterData",
              image: [
                "https://interdata.vn/blog/wp-content/uploads/2024/12/Dich-vu-VPS-Platinum.png",
                "https://interdata.vn/blog/wp-content/uploads/2024/12/Bang-gia-VPS-Platinum.png",
              ],
              description:
                "Dịch vụ VPS Platinum tại Việt Nam sử dụng CPU Intel Xeon Platinum, SSD NVMe U.2 Gen 4, IPv4 riêng và hỗ trợ kỹ thuật 24/7.",
              category:
                "VPS Platinum, Thuê VPS Platinum, VPS Platinum chất lượng, VPS Platinum uy tín",
              url: "https://interdata.vn/platinum/",
              brand: {
                "@type": "Brand",
                name: "InterData",
              },
            }),
          }}
        />
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${font.className} position-relative index-page light-theme`}
        id="index-page"
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W5ST9ZZQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {children}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MMT983V3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
      </body>
      <Script
        id="tawkto"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
var Tawk_API = Tawk_API || {};
var Tawk_LoadStart=new Date();
(function(){
var s1 = document.createElement('script'),s0=document.getElementsByTagName('script')[0];
s1.async = true;
s1.src = 'https://embed.tawk.to/6314564e37898912e96714ac/1gc3n28u7';
s1.charset = 'UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1, s0);
})();
  `,
        }}
      />

      <Script
        id="facebookeEvent"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '724288035081761');
fbq('track', 'PageView');
  `,
        }}
      />
    </html>
  );
}
