import { Prisma } from "@prisma/client";

export interface ISortingStrategy {
  sort(): Prisma.PostOrderByWithRelationInput;
}

export class NewestStrategy implements ISortingStrategy {
  sort() {
    return { createdAt: "desc" as Prisma.SortOrder };
  }
}

export class OldestStrategy implements ISortingStrategy {
  sort() {
    return { createdAt: "asc" as Prisma.SortOrder };
  }
}