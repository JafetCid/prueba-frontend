'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, MessageSquare, Pencil } from "lucide-react";

import { useUpdatePost } from "@/hooks/usePosts";
import { useAuthStore } from "@/store/authStore";
import { Button } from "../ui/button";
import { PostCardProps } from "@/types/components/posts";
import PostFormModal from "./PostFormModal";

export default function PostCard({ post, isAdmin }: PostCardProps) {

    const router = useRouter();
    const [isEditOpen, setIsEditOpen] = useState<boolean>(false);
    const { mutate: updatePost, isPending } = useUpdatePost();

    // agregar favoritos en Zustand 
    const favorites = useAuthStore((state) => state.favorites || []);
    const toggleFavorite = useAuthStore((state) => state.toggleFavorite);
    const isFavorite = favorites.includes(post.id);

    return (
        <>
            <div className="border rounded-lg p-4 space-y-3 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-2">
                    <h2 className="font-semibold text-sm capitalize line-clamp-2">
                        {post.title}
                    </h2>
                    {/* favorito accesible para todos */}
                    <button
                        onClick={() => toggleFavorite(post.id)}
                        className="shrink-0 cursor-pointer"
                        aria-label="Marcar favorito"
                    >
                        <Heart
                            size={18}
                            className={isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}
                        />
                    </button>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-3">{post.body}</p>

                <div className="flex gap-2 pt-1">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/posts/${post.id}`)}
                        className="flex items-center gap-1 cursor-pointer"
                    >
                        <MessageSquare size={14} />
                        Ver comentarios
                    </Button>

                    {/* solo el admin pueden editar */}
                    {isAdmin && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsEditOpen(true)}
                            className="flex items-center gap-1 cursor-pointer"
                        >
                            <Pencil size={14} />
                            Editar
                        </Button>
                    )}
                </div>
            </div>

            {isAdmin && (
                <PostFormModal
                    open={isEditOpen}
                    onClose={() => setIsEditOpen(false)}
                    initialData={post}
                    onSubmit={(data) => {
                        updatePost({ id: post.id, post: data });
                        setIsEditOpen(false);
                    }}
                    isPending={isPending}
                />
            )}
        </>
    )
}
