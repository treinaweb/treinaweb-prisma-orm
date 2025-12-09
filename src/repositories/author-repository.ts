import { Prisma, PrismaClient } from "../../generated/prisma";

export class AuthorRepository {
  constructor(private prisma: PrismaClient) {}

  async createAuthor(author: Prisma.AuthorCreateInput) {
    return await this.prisma.author.create({
      data: author,
      include: { books: true },
    });
  }

  async getAllAuthors() {
    return await this.prisma.author.findMany({
      include: {
        books: {
          include: { book: { select: { title: true, isbn: true, id: true } } },
        },
      },
    });
  }
}
