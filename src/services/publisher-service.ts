import { Prisma } from "../../generated/prisma";
import { PublisherRepository } from "../repositories/publisher-repository";

export class PublisherService {
  constructor(private publsiherRepository: PublisherRepository) {}

  async createPublisher(publisher: Prisma.PublisherCreateInput) {
    return await this.publsiherRepository.createPublisher(publisher);
  }

  async getAllPublisher() {
    return await this.publsiherRepository.getAllPublishers();
  }

  async getPublisherById(id: string) {
    return await this.publsiherRepository.getPublisherById(id);
  }

  async updatePublisher(id: string, data: Prisma.PublisherUpdateInput) {
    return await this.publsiherRepository.updatePublisher(id, data);
  }

  async deletePublisher(id: string) {
    return await this.publsiherRepository.deletePublisher(id);
  }
}
