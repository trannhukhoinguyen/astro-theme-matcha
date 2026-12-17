import authorAvatar from "@/assets/avatar.svg";
import channel1 from "@/assets/social-avatar/channel1.jpg";
import channel2 from "@/assets/social-avatar/channel2.jpg";
import channel3 from "@/assets/social-avatar/channel3.jpg";
import channel4 from "@/assets/social-avatar/channel4.jpg";
import channel5 from "@/assets/social-avatar/channel5.jpg";
import channel6 from "@/assets/social-avatar/channel6.jpg";
import channel7 from "@/assets/social-avatar/channel7.jpg";
import { defineSiteConfig, type SiteConfig } from "@/types/config";

export const siteConfig: SiteConfig = defineSiteConfig({
  site: {
    title: "Tổ Sư Thiền",
    description: "",
    lang: "zh-CN",
    dateLocale: "zh-CN",
  },

  author: {
    name: "Tổ Sư Thiền",
    bio: "Crafting Calm Web Spaces.",
    avatar: authorAvatar,
    roles: ["Writer", "Designer", "Web Developer", "Open-Source Enthusiast"],
    socials: [
      {
        href: "https://github.com",
        title: "GitHub",
        description: "Open-source projects and code.",
        icon: "mdi:github",
      },
      {
        href: "mailto:hello@example.com",
        title: "Email",
        description: "Feel free to reach out.",
        icon: "mdi:email",
      },
      {
        href: "/rss.xml",
        title: "RSS",
        description: "Subscribe to new posts.",
        icon: "mdi:rss",
      },
    ],
  },

  navigation: {
    fab: [
      {
        href: "/",
        label: "Home",
        icon: "mdi:home",
      },
      {
        href: "/channels",
        label: "Kênh",
        icon: "mdi:account-group",
      },
      {
        href: "/explore",
        label: "Khám phá",
        icon: "mdi:compass-outline",
      },
    ],
    explore: [
      {
        title: "Home",
        description: "Trang chủ",
        href: "/",
      },
      {
        title: "BÀI VIẾT",
        description: "Xem articles and essays.",
        href: "/blog",
      },
      {
        title: "GIÁC GIẢ",
        description: "Xem enlighteners.",
        href: "/enlighteners",
      },
      {
        title: "CÔNG ÁN",
        description: "Xem enlighteners.",
        href: "/koans",
      },
      {
        title: "LUẬN",
        description: "Xem LUẬN",
        href: "/abhidharma",
      },
      {
        title: "KÊNH",
        description: "Blogs and people worth reading.",
        href: "/channels",
      },
      {
        title: "Tags",
        description: "Xem posts by topic.",
        href: "/tag",
      },
    ],
    channels: [
      {
        id: "channel1",
        title: "THAM TỔ SƯ THIỀN",
        intro: "",
        link: "https://www.youtube.com/@thamtosuthien000",
        avatar: channel1,
      },
      {
        id: "channel2",
        title: "Tổ Sư Thiền",
        intro: "",
        link: "https://www.youtube.com/@t%E1%BB%95s%C6%B0thi%E1%BB%81n",
        avatar: channel2,
      },
      {
        id: "channel3",
        title: "Tổ Sư Thiền",
        intro: "",
        link: "https://www.youtube.com/@thientosu9432",
        avatar: channel3,
      },
      {
        id: "channel4",
        title: "Tông Phong Tổ Sư Thiền",
        intro: "",
        link: "https://www.youtube.com/@T%C3%B4ngPhongT%E1%BB%95S%C6%B0Thi%E1%BB%81n",
        avatar: channel4,
      },
      {
        id: "channel5",
        title: "Tổ Sư Thiền Hà Nội",
        intro: "",
        link: "https://www.youtube.com/@tosuthienhanoi",
        avatar: channel5,
      },
      {
        id: "channel6",
        title: "Tổ Sư Thiền _ Tham Thoại Đầu",
        intro: "",
        link: "https://www.youtube.com/@ToSuThien_ThamTho%E1%BA%A1i%C4%90%E1%BA%A7u",
        avatar: channel6,
      },
      {
        id: "channel7",
        title: "Tổ Sư Thiền",
        intro: "",
        link: "https://www.youtube.com/@tosuthien_org",
        avatar: channel7,
      },
    ],
    routes: [
      { path: "/", label: "HOME" },
      { path: "/abhidharma", label: "LUẬN" },
      { path: "/blog", label: "BÀI VIẾT" },
      { path: "/enlighteners", label: "GIÁC GIẢ" },
      { path: "/koans", label: "CÔNG ÁN" },
      { path: "/explore", label: "KHÁM PHÁ" },
      { path: "/channels", label: "KÊNH" },
      { path: "/tag", label: "TAGS" },
    ],
  },

  blog: {
    pageSize: 8,
  },

  commandPalette: {
    enabled: true,
    placeholder: "Search posts, tags, pages, or actions...",
    resultLimit: 18,
    links: [],
  },

  // Set to a Giscus config object to enable comments, or `false` to disable.
  // Example:
  // comments: {
  //   repo: "your-user/your-repo",
  //   repoId: "R_kgDO...",
  //   category: "Announcements",
  //   categoryId: "DIC_kwDO...",
  //   mapping: "pathname",
  //   strict: false,
  //   reactionsEnabled: true,
  //   emitMetadata: false,
  //   inputPosition: "bottom",
  //   lang: "zh-CN",
  //   theme: {
  //     lightCss: "/giscus-light.css",
  //     darkCss: "/giscus-dark.css",
  //     fallbackLight: "light",
  //     fallbackDark: "dark_dimmed",
  //   },
  // },
  comments: false,

  theme: {
    defaultTheme: "system",
    // OKLCH primary hue (0-360). Default 137 = Uji Matcha.
    // Try 255 (indigo), 25 (terracotta), 195 (celadon), or 310 (plum).
    hue: 137,
  },
});
