import { BookFilters, BooksResponse } from "@/types/services/books";

export const searchBookService = async (filters: BookFilters): Promise<BooksResponse> => {
    const params = new URLSearchParams();

    params.set('q', filters.query || '*');
    params.set('page', String(filters.page || 1));
    params.set('limit', '12');
    params.set('fields', 'key,title,author_name,first_publish_year,cover_i,number_of_pages_median,subject');

    if (filters.author) params.set('author', filters.author);
    if (filters.year) params.set('first_publish-year', filters.year);

    const response = await fetch(`https://openlibrary.org/search.json?${params.toString()}`);
    
    if (!response.ok) {
        throw new Error("Error al buscar los libros");
    }   

    return response.json();
}