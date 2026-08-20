export interface NavChild {
  label: string;
  link: string;
}

export interface NavItem {
  label: string;
  link?: string;
  items?: NavChild[];
}

export const navs: NavItem[] = [
  {
    label: "CLOUD SERVER",
    link: "https://interdata.vn/cloud-server/",
    items: [
      { label: "AMD Gen3 Cloud", link: "https://interdata.vn/amd-epyc-gen3-cloud" },
      { label: "Intel Platinum Gen2 Cloud", link: "/intel-platinum-gen2-cloud" },
    ],
  },
  {
    label: "THUÊ VPS",
    link: "https://interdata.vn/thue-vps",
    items: [
      { label: "VPS AMD", link: "https://interdata.vn/vps-amd/" },
      { label: "VPS Platinum", link: "https://interdata.vn/platinum" },
      { label: "VPS GOLD", link: "https://interdata.vn/vps-gold-enterprise-1gbps" },
      { label: "VPS Linux", link: "https://interdata.vn/vps-linux" },
      { label: "VPS Windows", link: "https://interdata.vn/vps-windows-enterprise" },
      { label: "VPS n8n", link: "/vps-n8n" },
      { label: "VPS Vibe Coding", link: "https://interdata.vn/vps-vibe-coding/" },
    ],
  },
  {
    label: "THUÊ MÁY CHỦ",
    link: "https://interdata.vn/vietnam-dedicated-server",
  },
  {
    label: "CHỖ ĐẶT MÁY CHỦ",
    items: [
      { label: "Chỗ đặt máy chủ tại Việt Nam", link: "https://interdata.vn/vietnam-co-location" },
      { label: "Chỗ đặt máy chủ tại USA", link: "https://interdata.vn/usa-co-location" },
    ],
  },
  {
    label: "HOSTING",
    link: "https://interdata.vn/thue-hosting/",
    items: [
      { label: "HOSTING AMD EPYC NVMe U.2", link: "https://interdata.vn/hosting-amd/" },
      { label: "Hosting Giá Rẻ NVMe U.2", link: "https://interdata.vn/hosting/nvme-cloud-hosting-1gbps" },
      { label: "SEO Hosting 20 IP", link: "https://interdata.vn/hosting/seo-hosting" },
      { label: "Singapore Hosting", link: "https://interdata.vn/hosting/singapore-hosting" },
    ],
  },
  {
    label: "FREE HOSTING",
    link: "https://interdata.vn/free-hosting",
  },
];
