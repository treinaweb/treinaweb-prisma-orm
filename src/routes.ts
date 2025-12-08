import { Request, Response, Router } from "express";
import { BookService } from "./services/book-service";
import prisma from "./lib/prisma";
import { BookRepository } from "./repositories/book-repository";
import { BookController } from "./controllers/book-controller";
import { PublisherRepository } from "./repositories/publisher-repository";
import { PublisherService } from "./services/publisher-service";
import { PublisherController } from "./controllers/publisher-controller";

const router = Router();


// Rotas Books
const bookRepository = new BookRepository(prisma)
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);

router.post("/books", (req: Request, res: Response) => bookController.createBook(req, res));
router.get("/books", (req: Request, res: Response) => bookController.getAllBooks(req, res));
router.get("/books/:id",(req: Request, res: Response) => bookController.getBooksById(req, res));
router.put("/books/:id",(req: Request, res: Response) => bookController.updateBook(req, res));
router.delete("/books/:id",(req: Request, res: Response) => bookController.deleteBook(req, res));

// Rotas Publisher
const publisherRepository = new PublisherRepository(prisma);
const publisherService = new PublisherService(publisherRepository);
const publisherController = new PublisherController(publisherService);

router.post("/publisher", (req: Request, res: Response) => publisherController.createPublisher(req, res));
router.get("/publisher", (req: Request, res: Response) => publisherController.getAllPublishers(req, res));
router.get("/publisher/:id",(req: Request, res: Response) => publisherController.getPublishersById(req, res));
router.put("/publisher/:id",(req: Request, res: Response) => publisherController.updatePublisher(req, res));
router.delete("/publisher/:id",(req: Request, res: Response) => publisherController.deletePublisher(req, res));

export default router;
