export type ExperienceLink = {
  name: string;
  url: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string | null;
  description: string;
  logo?: string;
  links?: ExperienceLink[];
};
