/** The section of the projects page a group is listed in */
export type ProjectCategory = 'featured' | 'academic' | 'other';

export type ProjectGroup = {
  slug: string;
  title: string;
  ptTitle?: string;
  overview: string;
  ptOverview?: string;
  /** Documentation site for the project as a whole, across all of its repositories */
  docsUrl?: string;
  category: ProjectCategory;
  projectRepoNames: string[];
};
