import { Prisma, PrismaClient } from "../../generated/prisma";

export class BookRepository {
  constructor(private prisma: PrismaClient) {}

  async createBook(book: Prisma.BookCreateInput) {
    return await this.prisma.book.create({
      data: book,
      include: { publisher: true },
    });
  }

  async getAllBooks() {
    return await this.prisma.book.findMany({
      include: { 
        publisher: { select: { name: true } },
        authors: {
          include: { author: { select: { id: true, name: true } } }
        }
      },
    });
  }


  async getBookById(id: string) {
    return await this.prisma.book.findUnique({
      where: { id },
    });
  }

  async updateBook(id: string, data: Prisma.BookUpdateInput) {
    return await this.prisma.book.update({
      where: { id },
      data,
    });
  }

  async deleteBook(id: string) {
    return await this.prisma.book.delete({
      where: { id },
    });
  }
}
