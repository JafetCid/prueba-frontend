import { searchBookService } from "@/services/books.service";
import { BookFilters } from "@/types/services/books";
import { useQuery } from "@tanstack/react-query";

export const useBooks = (filters: BookFilters) => {
    return useQuery({
        queryKey: ['books', filters],
        queryFn: () => searchBookService(filters),
        enabled: !!filters.query, // solo busca si hay query
        staleTime: 1000 * 60 * 5 // cache de 5 minutos
    });
}