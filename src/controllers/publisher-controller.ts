import { Request, Response } from "express";
import { PublisherService } from "../services/publisher-service";

export class PublisherController {
  constructor(private PublisherService: PublisherService) {}

  async createPublisher(req: Request, res: Response) {
    try {
      const publisherData = req.body;
      const Publisher = await this.PublisherService.createPublisher(publisherData);
      res.status(201).json(publisherData);
    } catch (error) {
      res.status(500).json({ message: "Erro ao cadastrar Publisher", error});
    }
  }

  async getAllPublishers(req: Request, res: Response) {
    try {
     const publisherData = await this.PublisherService.getAllPublisher();
     res.status(200).json(publisherData);
    } catch (error) {
      res.status(500).json({ message: "Erro ao cadastrar Publisher", error});
    }
  }

  async getPublishersById(req: Request, res: Response) {
    try {
     if (!req.params.id) return res.status(404).json({message: "Editora não encontrado", error: "ID é obrigatório"});
     const publisherId = req.params.id;
     const publisher = await this.PublisherService.getPublisherById(publisherId);
     if (!publisher) return res.status(404).json({message: "Editora não encontrado"});
     res.status(200).json(publisher);
    } catch (error) {
      res.status(500).json({ message: "Error ao buscar Editora", error});
    }
  }

  async updatePublisher(req: Request, res: Response) {
    try {
     if (!req.params.id) return res.status(404).json({message: "Editora não encontrado", error: "ID é obrigatório"});
     const publisherId = req.params.id;
     const updatedData = req.body;
     const updatedPublisher = await this.PublisherService.updatePublisher(publisherId, updatedData);
     if (!updatedPublisher) return res.status(404).json({message: "Editora não encontrado"});
     res.status(200).json(updatedPublisher);
    } catch (error) {
      res.status(500).json({ message: "Error ao atualizar Editora", error});
    }
  }

  async deletePublisher(req: Request, res: Response) {
    try {
     if (!req.params.id) return res.status(404).json({message: "Editora não encontrado", error: "ID é obrigatório"});
     const publisherId = req.params.id;
     const deleted = await this.PublisherService.deletePublisher(publisherId);

     if (!deleted) return res.status(404).json({message: "Editora não encontrado"});
     res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Error ao excluir Editora", error});
    }
  }
}