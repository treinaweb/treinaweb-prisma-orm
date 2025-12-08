import { Prisma, PrismaClient } from "../../generated/prisma";

export class PublisherRepository {
  constructor(private prisma: PrismaClient) {}

  async createPublisher(publisher: Prisma.PublisherCreateInput) {
    return await this.prisma.publisher.create({ data: publisher });
  }

  async getAllPublishers() {
    return await this.prisma.publisher.findMany();
  }

  async getPublisherById(id: string) {
    return await this.prisma.publisher.findUnique({
      where: { id }
    });
  }

  async updatePublisher(id: string, data: Prisma.PublisherUpdateInput) {
    return await this.prisma.publisher.update({
      where: { id },
      data
    })
  }

  async deletePublisher(id: string) {
    return await this.prisma.publisher.delete({
      where: { id }
    })
  }
}