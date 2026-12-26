export type Book = {
  id: string;
  name: string;
  /** Front cover, shown in the hover rectangle. Example: /books/book-1-front.jpg */
  front: string;
  /** Side / spine view, shown on the shelf. Example: /books/book-1-side.jpg */
  side: string;
  /** Spine thickness in px. */
  width: number;
};

export const books: Book[] = [
  {
    id: "book-1",
    name: "Book 1",
    front: "",
    side: "",
    width: 28,
  },
];
