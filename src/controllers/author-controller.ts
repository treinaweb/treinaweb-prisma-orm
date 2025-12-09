import { Request, Response } from "express";
import { AuthorService } from "../services/author-service";

export class AuthorController {
  constructor(private authorService: AuthorService) {}

  async createAuthor(req: Request, res: Response) {
    try {
      const authorData = req.body;
      const author = await this.authorService.createAuthor(authorData);
      res.status(201).json(author);
    } catch (error) {
      res.status(500).json({ message: "Erro ao cadastrar autor", error});
    }
  }

  async getAllAuthors(req: Request, res: Response) {
    try {
     const authors = await this.authorService.getAllAuthor();
     res.status(200).json(authors);
    } catch (error) {
      res.status(500).json({ message: "Erro ao cadastrar autor", error});
    }
  }
}