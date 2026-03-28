'use client';

import { useState } from "react";
import { Search } from "lucide-react";

import BookCard from "@/components/books/BookCard";
import BookDetails from "@/components/books/BookDetails";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useBooks } from "@/hooks/useBooks";
import { Book } from "@/types/services/books";

export default function page() {

  const [query, setQuery] = useState<string>('');
  const [author, setAuthor] = useState<string>('');
  const [year, setYear] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const { data, isLoading, isError } = useBooks({
    query: search,
    author,
    year,
    page,
  });

  const handleSearch = () => {
    if (!query.trim()) return;
    setSearch(query);
    setPage(1);
  }

  // buscar al presionar enter
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  }

  const totalPages = data ? Math.ceil(data.numFound / 12) : 0;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Buscador de libros</h1>

      {/* filtros */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex gap-3 flex-1 min-w-50">
          <Input
            placeholder="Buscar libros..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button
            className="flex items-center gap-2"
            onClick={handleSearch}
          >
            <Search size={16} />
            Busacar
          </Button>
        </div>

        <Input
          placeholder="Filtrar por autor..."
          className="max-w-37.5"
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value)
            setPage(1);
          }}
        />
      </div>

      {/* resultados */}
      {!search && (
        <p className="text-muted-foreground">Escribe algo para buscar un libro</p>
      )}

      {data && (
        <p className="text-sm text-muted-foreground">
          {data.numFound.toLocaleString()} resultados encontrados
        </p>
      )}

      {/* sin resultados despues de buscar */}
      {search && !isLoading && data?.docs.length === 0 && (
        <div className="flex flex-col items-center gap-2 py-12 text-muted-foreground">
          <p className="text-4xl">🔍</p>
          <p className="font-medium">No se encontraron libros</p>
          <p className="text-sm">Intenta con otros términos de búsqueda</p>
        </div>
      )}

      {isLoading && <p>Buscando libros...</p>}
      {isError && <p className="text-red-500">Error al buscar libros</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {data?.docs.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            onClick={() => setSelectedBook(book)}
          />
        ))}
      </div>

      {/* paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Página {page} de {totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              className="cursor-pointer"
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
            >
              Anterior
            </Button>
            <Button
              className="cursor-pointer"
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= totalPages}
            >
              Siguiente
            </Button>
          </div>
        </div>
      )}

      {/* detalle del libro */}
      {selectedBook && (
        <BookDetails
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  )
}
