

export interface IProject {
  title: string;
  slug: string;
  thumbnail: string;
  description: string;
  features: string[];
  technologies: string[];
  githubLink?: string;
  liveSite?: string;
  status: "draft" | "published";
  createdAt: Date;
  updatedAt: Date;
}
