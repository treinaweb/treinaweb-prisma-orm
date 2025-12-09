import { Prisma } from "../../generated/prisma";
import { AuthorRepository } from "../repositories/author-repository";


export class AuthorService {
  constructor(private authorRepository: AuthorRepository) {}

  async createAuthor(author: Prisma.AuthorCreateInput) {
    return await this.authorRepository.createAuthor(author);
  }

  async getAllAuthor() {
    return await this.authorRepository.getAllAuthors();
  }
}