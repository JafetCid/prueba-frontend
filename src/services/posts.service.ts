import { Post, Comment } from "@/types/services/posts";

// obtener todos los posts
export const getPostsService = async (): Promise<Post[]> => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    
    if (!response.ok) {
        throw new Error("Error al obtener los posts");    
    }

    return response.json();
}

// obtener posts por usuario
export const getPostsByUserService = async (userId: number): Promise<Post[]> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);

    if (!response.ok) {
        throw new Error("Error al obtener los posts del usuario");    
    }

    return response.json();    
}

// obtener un post por id
export const getPostsByIdService = async (id: number): Promise<Post> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    if (!response.ok) {
        throw new Error("Error al obtener el post");    
    }

    return response.json();    
}

// obtener los comentarios de un post
export const getCommentsByPostService = async (postId: number): Promise<Comment[]> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);

    if (!response.ok) {
        throw new Error("Error al obtener los comentarios");    
    }

    return response.json();    
}

// crear un post
export const createPostService = async (post: Omit<Post, 'id'>): Promise<Post> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
    });

    if (!response.ok) {
        throw new Error("Error al crear el post");    
    }

    return response.json();    
}

// actualizar un post
export const updatePostService = async (id: number, post: Partial<Post>): Promise<Post> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
    });

    if (!response.ok) {
        throw new Error("Error al actualizar el post");    
    }

    return response.json();    
}