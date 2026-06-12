import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { BlogPost } from "@/types/blog";
import { Portfolio } from "@/types/portfolio";

const blogDir = path.join(process.cwd(), "src/content/blog");
const portfolioDir = path.join(process.cwd(), "src/content/portfolio");

// Ensure directories exist
function ensureDirs() {
  if (!fs.existsSync(blogDir)) {
    fs.mkdirSync(blogDir, { recursive: true });
  }
  if (!fs.existsSync(portfolioDir)) {
    fs.mkdirSync(portfolioDir, { recursive: true });
  }
}

export function getBlogPosts(): BlogPost[] {
  ensureDirs();
  const files = fs.readdirSync(blogDir);
  const posts = files
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => {
      const filePath = path.join(blogDir, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(fileContent);
      const slug = file.replace(/\.mdx?$/, "");

      return {
        ...data,
        slug,
      } as BlogPost;
    });

  // Sort by publishedAt descending
  return posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getBlogPostBySlug(
  slug: string
): Promise<{ post: BlogPost; contentHtml: string } | null> {
  ensureDirs();
  try {
    const mdPath = path.join(blogDir, `${slug}.md`);
    const mdxPath = path.join(blogDir, `${slug}.mdx`);
    const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

    if (!filePath) return null;

    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);
    const contentHtml = await marked.parse(content);

    return {
      post: {
        ...data,
        slug,
      } as BlogPost,
      contentHtml,
    };
  } catch (e) {
    console.error("Error loading blog post:", e);
    return null;
  }
}

export function getPortfolioItems(): Portfolio[] {
  ensureDirs();
  const files = fs.readdirSync(portfolioDir);
  return files
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => {
      const filePath = path.join(portfolioDir, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(fileContent);
      const slug = file.replace(/\.mdx?$/, "");

      return {
        ...data,
        slug,
      } as Portfolio;
    });
}

export async function getPortfolioItemBySlug(
  slug: string
): Promise<{ item: Portfolio; contentHtml: string } | null> {
  ensureDirs();
  try {
    const mdPath = path.join(portfolioDir, `${slug}.md`);
    const mdxPath = path.join(portfolioDir, `${slug}.mdx`);
    const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

    if (!filePath) return null;

    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);
    const contentHtml = await marked.parse(content);

    return {
      item: {
        ...data,
        slug,
      } as Portfolio,
      contentHtml,
    };
  } catch (e) {
    console.error("Error loading portfolio item:", e);
    return null;
  }
}
