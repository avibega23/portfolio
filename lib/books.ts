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
    id: "1",
    name: "Can't Hurt Me",
    front: "/bookshelf/cant-hurt-me-front.jpg",
    side: "/bookshelf/cant-hurt-me-side.jpeg",
    width: 28,
  },
];
