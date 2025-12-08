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

  async getAllBooks(req: Request, res: Response) {
    try {
     const books = await this.bookService.getAllBoks();
     res.status(200).json(books);
    } catch (error) {
      res.status(500).json({ message: "Erro ao cadastrar Book", error});
    }
  }

  async getBooksById(req: Request, res: Response) {
    try {
     if (!req.params.id) return res.status(404).json({message: "Livro não encontrado", error: "ID é obrigatório"});
     const bookId = req.params.id;
     const book = await this.bookService.getBookById(bookId);
     if (!book) return res.status(404).json({message: "Livro não encontrado"});
     res.status(200).json(book);
    } catch (error) {
      res.status(500).json({ message: "Error ao buscar livro", error});
    }
  }

  async updateBook(req: Request, res: Response) {
    try {
     if (!req.params.id) return res.status(404).json({message: "Livro não encontrado", error: "ID é obrigatório"});
     const bookId = req.params.id;
     const updatedData = req.body;
     const updatedBook = await this.bookService.updateBook(bookId, updatedData);
     if (!updatedBook) return res.status(404).json({message: "Livro não encontrado"});
     res.status(200).json(updatedBook);
    } catch (error) {
      res.status(500).json({ message: "Error ao atualizar livro", error});
    }
  }

  async deleteBook(req: Request, res: Response) {
    try {
     if (!req.params.id) return res.status(404).json({message: "Livro não encontrado", error: "ID é obrigatório"});
     const bookId = req.params.id;
     const deleted = await this.bookService.deleteBook(bookId);

     if (!deleted) return res.status(404).json({message: "Livro não encontrado"});
     res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Error ao excluir livro", error});
    }
  }
}