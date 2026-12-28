export type WritingKind = "blog" | "journal";

export type WritingEntry = {
  kind: WritingKind;
  slug: string;
  title: string;
  date: string;
  description?: string;
  image: string;
  html: string;
};

export type WritingNeighbor = Pick<WritingEntry, "slug" | "title" | "date">;

export type WritingListItem = {
  slug: string;
  title: string;
  date: string;
  searchText: string;
};
