'use client';

import { Button } from "@/components/ui/button";
import { useCommentsByPost, usePostsById } from "@/hooks/usePosts";
import { PostDetailsPageProps } from "@/types/app/posts";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";
import { use } from "react";

export default function page({ params }: PostDetailsPageProps) {

  const { id } = use(params);
  const router = useRouter();
  const postId = Number(id);

  const { data: post, isLoading: isLoadingPost } = usePostsById(postId);
  const { data: comments, isLoading: isLoadingComments } = useCommentsByPost(postId);

  if (isLoadingPost) return (
    <div className="flex justify-center items-center text-muted-foreground">
      <p className="p-6">Cargando post...</p>
    </div>
  );

  if (!post) return (
    <div className="p-6 flex flex-col items-center gap-3">
      <p className="text-red-500 font-medium">Error al cargar el post</p>
      <p className="text-sm text-muted-foreground">Intenta recargar la página</p>
      <Button onClick={() => window.location.reload()}>
        Recargar
      </Button>
    </div>
  );

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="flex items-center gap-2 cursor-pointer"
      >
        <ArrowLeft size={16} />
        Volver
      </Button>

      {/* post */}
      <div className="border rounded-lg p-6 space-y-3">
        <p className="text-xs text-muted-foreground">Usuario #{post.userId}</p>
        <h1 className="text-2xl font-bold capitalize">{post.title}</h1>
        <p className="text-muted-foreground leading-relaxed">{post.body}</p>
      </div>

      {/* comentarios */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare size={18} />
          <h2 className="text-lg font-semibold">
            Comentarios {comments ? `(${comments.length})` : ''}
          </h2>
        </div>

        {isLoadingComments ? (
          <p className="text-muted-foreground">Cargando comentarios...</p>
        ) : (
          <div className="space-y-3">
            {comments?.map((comment) => (
              <div key={comment.id} className="border rounded-lg p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{comment.name}</p>
                  <p className="text-xs text-muted-foreground">{comment.email}</p>
                </div>
                <p className="text-sm text-muted-foreground">{comment.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
