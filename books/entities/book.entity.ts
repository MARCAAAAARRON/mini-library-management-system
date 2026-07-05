export class Book {
  id!: number;
  title!: string;
  author!: string;
  isAvailable!: boolean;
  borrowedBy!: number | null;
}
