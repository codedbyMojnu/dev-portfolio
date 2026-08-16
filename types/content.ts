export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  cover?: string;
  draft?: boolean;
}

export interface PostMeta extends PostFrontmatter {
  slug: string;
  readingTime: string;
}

export interface Post extends PostMeta {
  html: string;
  headings: Heading[];
}

export interface Heading {
  depth: number;
  text: string;
  slug: string;
}

export interface ProjectFrontmatter {
  title: string;
  description: string;
  date: string;
  stack: string[];
  tags: string[];
  cover?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  order?: number;
  draft?: boolean;
}

export interface ProjectMeta extends ProjectFrontmatter {
  slug: string;
}

export interface Project extends ProjectMeta {
  html: string;
}
