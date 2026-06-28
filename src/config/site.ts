export const siteConfig = {
  name: "Alex Tran",
  title: "Alex Tran - Hồ sơ năng lực Business Analyst",
  description: "Website thương hiệu cá nhân và hồ sơ năng lực của Alex Tran, một Business Analyst chuyên về ERP & Giáo dục.",
  url: "https://friday-ba.vercel.app",
  ogImage: "https://friday-ba.vercel.app/og-image.png",
  author: {
    name: "Alex Tran",
    title: "Business Analyst",
    specialties: ["ERP Systems", "EduTech", "Business Analysis", "BPMN", "ERD", "User Story"],
    bio: "Business Analyst thực chiến trong ERP & Education. Tôi biến các vấn đề nghiệp vụ phức tạp thành tài liệu rõ ràng, dễ hiểu và có thể triển khai được cho đội phát triển.",
    avatar: "/avatar.jpg",
    email: "alextran.work2025@gmail.com",
    linkedin: "https://www.linkedin.com/in/tranvietanh2011/",
    github: "https://github.com/friday-ba",
    facebook: "https://www.facebook.com/alextran684/",
    instagram: "https://www.instagram.com/_tvanh2011_/",
    
  },
  mainNav: [
    {
      title: "Giới thiệu",
      href: "/#about",
    },
    {
      title: "Bài viết",
      href: "/#articles",
    },
    {
      title: "Case Study",
      href: "/#case-study",
    },
    {
      title: "Tài nguyên",
      href: "/#resources",
    },
    {
      title: "Liên hệ",
      href: "/#contact",
    },
  ],
};

export type SiteConfig = typeof siteConfig;

