export const siteConfig = {
  name: "Friday BA",
  title: "Friday BA - Business Analyst Portfolio",
  description: "Personal brand website and portfolio of Friday BA, a Business Analyst specializing in ERP & Education.",
  url: "https://friday-ba.vercel.app",
  ogImage: "https://friday-ba.vercel.app/og-image.png",
  author: {
    name: "Friday BA",
    title: "Business Analyst",
    specialties: ["ERP Systems", "EduTech", "Business Analysis", "BPMN", "ERD", "User Story"],
    bio: "Business Analyst thực chiến trong ERP & Education. Tôi biến các vấn đề nghiệp vụ phức tạp thành tài liệu rõ ràng, dễ hiểu và có thể triển khai được cho đội phát triển.",
    avatar: "/avatar.jpg",
    email: "friday.ba@gmail.com",
    linkedin: "https://linkedin.com/in/friday-ba",
    github: "https://github.com/friday-ba",
  },
  mainNav: [
    {
      title: "About",
      href: "/#about",
    },
    {
      title: "Articles",
      href: "/#articles",
    },
    {
      title: "Case Study",
      href: "/#case-study",
    },
    {
      title: "Resources",
      href: "/#resources",
    },
    {
      title: "Contact",
      href: "/#contact",
    },
  ],
};

export type SiteConfig = typeof siteConfig;

