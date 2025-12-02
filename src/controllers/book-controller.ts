import { Request, Response } from "express";
import { BookService } from "../services/book-service";

export class BookController {
  constructor(private bookService: BookService) {}

  async createBook(req: Request, res: Response) {
    try {
      const bookData = req.body;
      const book = await this.bookService.createBook(bookData);
      res.status(201).json(book);
    } catch (error) {
      res.status(500).json({ message: "Erro ao cadastrar Book", error});
    }
  }
}