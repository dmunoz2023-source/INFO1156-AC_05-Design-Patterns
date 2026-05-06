import { Injectable } from "@nestjs/common";
import { AddLikeDto, CreateCommentDto, CreatePostDto } from "@/posts/posts.dtos";
import { PrismaService } from "@/prisma/prisma.service";

// Corrección de rutas según tu estructura
import { PostFactory } from "./posts.factory"; 
import { ISortingStrategy, NewestSorting } from "./strategies/sorting.strategy";
import { CommentModerator } from "./decorators/comment-moderator";

@Injectable()
export class PostsService {
    private sortingStrategy: ISortingStrategy = new NewestSorting();

    constructor(private readonly prisma: PrismaService) {}

    setSortingStrategy(strategy: ISortingStrategy) {
        this.sortingStrategy = strategy;
    }

    create(data: CreatePostDto) {
        // Usa la Factory
        const postData = PostFactory.create(data);
        return this.prisma.post.create({ data: postData });
    }

    findAll() {
        // Usa la Strategy
        return this.prisma.post.findMany({
            orderBy: this.sortingStrategy.getOrderBy(),
        });
    }

    createComment(postId: number, data: CreateCommentDto) {
        // Usa el Moderador
        const cleanContent = CommentModerator.moderate(data.content);
        return this.prisma.comment.create({
            data: {
                postId,
                content: cleanContent,
                source: "service",
            },
        });
    }

    findById(id: number) {
        return this.prisma.post.findUnique({ where: { id } });
    }

    addLike(postId: number, data: AddLikeDto) {
        return this.prisma.like.create({
            data: {
                postId,
                reactionType: data.reactionType || "like",
                weight: data.weight || 1,
                source: "service",
            },
        });
    }
}