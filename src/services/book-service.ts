import { Prisma } from "../../generated/prisma";
import { BookRepository } from "../repositories/book-repository";

export class BookService {
  constructor(private bookRepository: BookRepository) {}

  async createBook(book: Prisma.BookCreateInput) {
    return await this.bookRepository.createBook(book);
  }

  async getAllBoks() {
    return await this.bookRepository.getAllBooks();
  }

  async getBookById(id: string) {
    return await this.bookRepository.getBookById(id);
  }

  async updateBook(id: string, data: Prisma.BookUpdateInput) {
    return await this.bookRepository.updateBook(id, data);
  }

  async deleteBook(id: string) {
    return await this.bookRepository.deleteBook(id);
  }
}
