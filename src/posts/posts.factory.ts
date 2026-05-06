import { CreatePostDto } from "./posts.dtos";

export class PostFactory {
  static create(data: CreatePostDto) {
    // Aquí puedes agregar lógica de inicialización extra
    return {
      ...data,
      createdAt: new Date(),
    };
  }
}