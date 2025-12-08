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
router.get("/books", (req: Request, res: Response) => bookController.getAllBooks(req, res));
router.get("/books/:id",(req: Request, res: Response) => bookController.getBooksById(req, res));
router.put("/books/:id",(req: Request, res: Response) => bookController.updateBook(req, res));
router.delete("/books/:id",(req: Request, res: Response) => bookController.deleteBook(req, res));

export default router;
