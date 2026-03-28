'use client';

import PostCard from "@/components/posts/PostCard";
import PostFormModal from "@/components/posts/PostFormModal";
import { Button } from "@/components/ui/button";
import { useCreatePost, usePosts } from "@/hooks/usePosts";
import { useAuthStore } from "@/store/authStore";
import { Plus } from "lucide-react";
import { useState } from "react";

export default function page() {

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { data: posts, isLoading, isError } = usePosts();
  const { mutate: creatPost, isPending } = useCreatePost();

  // verficamos el rol para mostrar u ocultar las acciones de admin
  const role = useAuthStore((state) => state.user?.role);
  const isAdmin = role === 'admin';

  if (isLoading) return (
    <div className="flex justify-center items-center text-muted-foreground">
      <p className="p-6">Cargando posts...</p>
    </div>
  );

  if (isError) return (
    <div className="p-6 flex flex-col items-center gap-3">
      <p className="text-red-500 font-medium">Error al cargar los posts</p>
      <p className="text-sm text-muted-foreground">Intenta recargar la página</p>
      <Button onClick={() => window.location.reload()}>
        Recargar
      </Button>
    </div>
  );

  // estado vacio cuando no hay posts
  if (!posts?.length) return (
    <div className="p-6 flex flex-col items-center gap-2 text-muted-foreground">
      <p className="font-medium">No hay posts disponibles</p>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Posts</h1>

        {/* solo el role admin puede crear posts */}
        {isAdmin && (
          <Button
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={16} />
            Nuevo post
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts?.map((post) => (
          <PostCard
            key={post.id}
            isAdmin={isAdmin}
            post={post}
          />
        ))}

        {isAdmin && (
          <PostFormModal
            open={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={(data) => {
              creatPost({ ...data, userId: 1 });
              setIsModalOpen(false);
            }}
            isPending={isPending}
          />
        )}
      </div>
    </div>
  )
}
