export interface Work {
  slug: string;
  title: string;
  description: string;
  content: string;
  coverImage: string;
  tags: string[];
  date: string;
  links?: {
    live?: string;
    github?: string;
  };
}

export interface WorksData {
  works: Work[];
}
