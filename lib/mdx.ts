import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'projects');

export type ProjectLinks = {
  demo?: string;
  github?: string;
  app?: string;
};

export type ProjectFrontMatter = {
  title: string;
  year: string;
  role: string;
  stack: string;
  summary?: string;
  tags?: string[];
  links?: ProjectLinks;
};

export type ProjectListItem = ProjectFrontMatter & { slug: string };

function normalizeStringArray(value: unknown): string[] | undefined {
  if (!value) return undefined;
  if (Array.isArray(value)) return value.map((v) => String(v)).filter(Boolean);
  return undefined;
}

function normalizeLinks(value: unknown): ProjectLinks | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const v = value as Record<string, unknown>;
  const out: ProjectLinks = {};
  if (v.demo) out.demo = String(v.demo);
  if (v.github) out.github = String(v.github);
  if (v.app) out.app = String(v.app);
  return Object.keys(out).length ? out : undefined;
}

export async function getAllProjects(): Promise<ProjectListItem[]> {
  const files = await fs.readdir(CONTENT_DIR);
  const mdxFiles = files.filter((f) => f.endsWith('.mdx'));

  const items: ProjectListItem[] = [];
  for (const filename of mdxFiles) {
    const slug = filename.replace(/\.mdx$/, '');
    const fullPath = path.join(CONTENT_DIR, filename);
    const raw = await fs.readFile(fullPath, 'utf-8');
    const { data } = matter(raw);

    items.push({
      slug,
      title: String(data.title ?? slug),
      year: String(data.year ?? ''),
      role: String(data.role ?? ''),
      stack: String(data.stack ?? ''),
      summary: data.summary ? String(data.summary) : undefined,
      tags: normalizeStringArray(data.tags),
      links: normalizeLinks(data.links),
    });
  }

  // Newest first
  items.sort((a, b) => (b.year || '').localeCompare(a.year || ''));
  return items;
}

export async function getProjectBySlug(slug: string): Promise<{
  slug: string;
  frontMatter: ProjectFrontMatter;
  source: string;
} | null> {
  const fullPath = path.join(CONTENT_DIR, `${slug}.mdx`);
  try {
    const raw = await fs.readFile(fullPath, 'utf-8');
    const { content, data } = matter(raw);

    return {
      slug,
      frontMatter: {
        title: String(data.title ?? slug),
        year: String(data.year ?? ''),
        role: String(data.role ?? ''),
        stack: String(data.stack ?? ''),
        summary: data.summary ? String(data.summary) : undefined,
        tags: normalizeStringArray(data.tags),
        links: normalizeLinks(data.links),
      },
      source: content,
    };
  } catch {
    return null;
  }
}
