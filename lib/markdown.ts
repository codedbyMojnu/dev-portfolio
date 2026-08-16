import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

import type {
  Heading,
  Post,
  PostFrontmatter,
  PostMeta,
  Project,
  ProjectFrontmatter,
  ProjectMeta,
} from "@/types/content";
import { estimateReadingTime } from "@/lib/utils";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const isProd = process.env.NODE_ENV === "production";

/**
 * A small, dependency-light remark/rehype pipeline that turns raw Markdown
 * into static HTML at build time. Nothing here ships to the client — the
 * output is plain HTML rendered via `dangerouslySetInnerHTML`, which keeps
 * blog/project pages extremely lightweight and fully crawlable by search
 * engine bots (no client-side rendering required to see content).
 */
async function markdownToHtml(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: "wrap",
      properties: { className: ["anchor-heading", "no-underline"] },
    })
    .use(rehypeHighlight, { detect: true, ignoreMissing: true })
    .use(rehypeStringify)
    .process(markdown);

  return String(file);
}

/** Extract heading nodes for an in-page table of contents (h2/h3 only). */
function extractHeadings(markdown: string): Heading[] {
  const lines = markdown.split("\n");
  const headings: Heading[] = [];

  for (const line of lines) {
    const match = /^(#{2,3})\s+(.*)$/.exec(line.trim());
    if (!match) continue;
    const depth = match[1].length;
    const text = match[2].replace(/[#*`]/g, "").trim();
    const slug = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    headings.push({ depth, text, slug });
  }

  return headings;
}

function readMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => file.endsWith(".md"));
}

/* ----------------------------------------------------------------------- */
/* Blog posts                                                              */
/* ----------------------------------------------------------------------- */

export function getPostSlugs(): string[] {
  return readMarkdownFiles(BLOG_DIR).map((file) => file.replace(/\.md$/, ""));
}

export function getAllPosts(): PostMeta[] {
  const posts = getPostSlugs().map((slug) => {
    const fullPath = path.join(BLOG_DIR, `${slug}.md`);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const fm = data as PostFrontmatter;

    return {
      ...fm,
      slug,
      tags: fm.tags ?? [],
      readingTime: estimateReadingTime(content),
    } satisfies PostMeta;
  });

  return posts
    .filter((post) => !post.draft || !isProd)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fullPath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as PostFrontmatter;
  const html = await markdownToHtml(content);

  return {
    ...fm,
    slug,
    tags: fm.tags ?? [],
    readingTime: estimateReadingTime(content),
    html,
    headings: extractHeadings(content),
  };
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts, ([tag, count]) => ({ tag, count })).sort(
    (a, b) => b.count - a.count
  );
}

export function getRelatedPosts(current: PostMeta, limit = 2): PostMeta[] {
  return getAllPosts()
    .filter((post) => post.slug !== current.slug)
    .map((post) => ({
      post,
      score: post.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.post);
}

/* ----------------------------------------------------------------------- */
/* Projects                                                                 */
/* ----------------------------------------------------------------------- */

export function getProjectSlugs(): string[] {
  return readMarkdownFiles(PROJECTS_DIR).map((file) => file.replace(/\.md$/, ""));
}

export function getAllProjects(): ProjectMeta[] {
  const projects = getProjectSlugs().map((slug) => {
    const fullPath = path.join(PROJECTS_DIR, `${slug}.md`);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(raw);
    const fm = data as ProjectFrontmatter;

    return {
      ...fm,
      slug,
      stack: fm.stack ?? [],
      tags: fm.tags ?? [],
    } satisfies ProjectMeta;
  });

  return projects
    .filter((project) => !project.draft || !isProd)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getFeaturedProjects(limit = 3): ProjectMeta[] {
  return getAllProjects()
    .filter((project) => project.featured)
    .slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const fullPath = path.join(PROJECTS_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as ProjectFrontmatter;
  const html = await markdownToHtml(content);

  return {
    ...fm,
    slug,
    stack: fm.stack ?? [],
    tags: fm.tags ?? [],
    html,
  };
}
