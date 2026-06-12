import { MetadataRoute } from "next";
import { getBlogPosts, getPortfolioItems } from "@/lib/content";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts();
  const portfolios = getPortfolioItems();

  const blogUrls = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
  }));

  const portfolioUrls = portfolios.map((item) => ({
    url: `${siteConfig.url}/portfolio/${item.slug}`,
    lastModified: new Date(),
  }));

  const staticUrls = ["", "/blog", "/portfolio", "/about", "/contact"].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));

  return [...staticUrls, ...blogUrls, ...portfolioUrls];
}
