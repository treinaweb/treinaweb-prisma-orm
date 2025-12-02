import { Request, Response, Router } from "express";
import { DATABASE_BOOKS } from "./database";
import { BookService } from "./services/book-service";
import prisma from "./lib/prisma";
import { BookRepository } from "./repositories/book-repository";
import { BookController } from "./controllers/book-controller";

const router = Router();

const bookRepository = new BookRepository(prisma)
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);


router.post("/books", (req: Request, res: Response) => bookController.createBook(req, res));

router.get("/books", (req: Request, res: Response) => {
  const ano = Number(req.query.ano);

  if (ano) {
    const filteredBooks = DATABASE_BOOKS.filter(book => book.ano === ano);
    return res.status(200).json(filteredBooks);
  }

  res.status(200).json(DATABASE_BOOKS);
});

router.get("/books/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const book = DATABASE_BOOKS.find((book: { id: number }) => book.id === id);

  if (!book) {
    return res.status(404).json({ message: "Livro não encontrado!" });
  }

  res.status(200).json(book);
});

router.delete("/books/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const bookIndex = DATABASE_BOOKS.findIndex(
    (book: { id: number }) => book.id === id
  );

  if (bookIndex < 0) {
    return res.status(404).json({ message: "Livro não encontrado!" });
  }

  DATABASE_BOOKS.splice(bookIndex, 1);
  res.status(204).send();
});

router.patch("/books/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const newBook = req.body;
  const bookIndex = DATABASE_BOOKS.findIndex(
    (book: { id: number }) => book.id === id
  );

  if (bookIndex < 0) {
    return res.status(404).json({ message: "Livro não encontrado!" });
  }

  DATABASE_BOOKS[bookIndex] = { ...DATABASE_BOOKS[bookIndex], ...newBook };
  res.status(200).send(DATABASE_BOOKS[bookIndex]);
});

export default router;
