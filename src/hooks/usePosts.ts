import { createPostService, getCommentsByPostService, getPostsByIdService, getPostsByUserService, getPostsService, updatePostService } from "@/services/posts.service";
import { Post } from "@/types/services/posts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

// hook para todos los posts
// TanStack Query cachea el resultado con la key ['posts'], evitando peticiones innecesarias si los datos no han cambiado
export const usePosts = () => {
    return useQuery({
        queryKey: ['posts'],
        queryFn: getPostsService
    });
}

// hook para posts por usuario
// enabled: !!userId evita que se haga el fetch si no hay userId, previniendo peticiones con parámetros inválidos
export const usePostsByUser = (userId: number) => {
    return useQuery({
        queryKey: ['posts', 'user', userId],
        queryFn: () => getPostsByUserService(userId),
        enabled: !!userId, // solo hace el fetch si hay userId
    });
}

// hook para un post por id
// la queryKey incluye el id para que cada post tenga su propio caché independiente, evitando que se sobreescriban entre sí
export const usePostsById = (id: number) => {
    return useQuery({
        queryKey: ['posts', id],
        queryFn: () => getPostsByIdService(id),
        enabled: !!id, // solo hace el fetch si hay id
    });
}

// hook para comentarios de un post
// se separa en su propia queryKey ['comments', postId] para que el caché de comentarios sea independiente del caché de posts
export const useCommentsByPost = (postId: number) => {
    return useQuery({
        queryKey: ['comments', postId],
        queryFn: () => getCommentsByPostService(postId),
        enabled: !!postId, // solo hace el fetch si hay postId
    });
}

// hook para crear un post con actualización optimista
// la actualización optimista mejora la UX actualizando la UI inmediatamente
// sin esperar la respuesta del servidor. Si la petición falla, se revierte
// automáticamente al estado anterior gracias al snapshot guardado en onMutate
export function useCreatePost() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createPostService,
        // actualización optimista, agrega el post antes de que responda la API
        onMutate: async (newPost) => {
            // cancelamos cualquier refetch en curso para evitar que sobreescriba nuestra actualización optimista
            await queryClient.cancelQueries({ queryKey: ['posts'] });
            const previousPosts = queryClient.getQueryData<Post[]>(['posts']);  // guardamos el estado actual como snapshot

            queryClient.setQueryData<Post[]>(['posts'], (old = []) => [
                { ...newPost, id: Date.now() }, // id temporal
                ...old,
            ]);

            return { previousPosts };
        },
        // si falla, revertimos al estado anterior
        onError: (err, newPost, context) => {
            queryClient.setQueryData(['posts'], context?.previousPosts);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        },
    });
}

// hook para editar un post con actualización optimista
// mismo patrón que useCreatePost pero a nivel de post individual, actualizando solo el caché del post editado en lugar de toda la lista
export function useUpdatePost() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, post }: { id: number; post: Partial<Post> }) =>
            updatePostService(id, post),
        onMutate: async ({ id, post }) => {
            await queryClient.cancelQueries({ queryKey: ['posts', id] });
            const previousPost = queryClient.getQueryData<Post>(['posts', id]);

            // fusionamos los cambios con el post actual en el cache
            queryClient.setQueryData<Post>(['posts', id], (old) =>
                old ? { ...old, ...post } : old
            );

            return { previousPost };
        },
        // revertimos al snapshot si la petición falla
        onError: (err, variables, context) => {
            queryClient.setQueryData(['posts', variables.id], context?.previousPost);
        },
        // invalidamos tanto el post individual como la lista completa para mantener la consistencia del cache
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: ['posts', variables.id] });
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        },
    });
}