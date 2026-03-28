'use client';

import Image from "next/image";

import { BookCardProps } from "@/types/components/books";

export default function BookCard({ book, onClick }: BookCardProps) {

    const coverUrl = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null;

    return (
        <div
            className="p-2 rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow"
            onClick={onClick}
        >
            {/* portada */}
            <div className="relative h-56 w-full justify-center">
                {coverUrl ? (
                    <Image
                        src={coverUrl}
                        alt={book.title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-contain"
                    />
                ) : (
                    <div className="h-full flex items-center justify-center">
                        <p className="text-muted-foreground text-xs text-center px-4">
                            Sin portada
                        </p>
                    </div>
                )}
            </div>

            {/* info */}
            <div className="p-3 space-y-1 flex-1 flex flex-col justify-between">
                <p className="font-medium text-sm line-clamp-2">{book.title}</p>
                {book.author_name && (
                    <p className="text-sm text-muted-foreground line-clamp-1">
                        {book.author_name[0]}
                    </p>
                )}
                {book.first_publish_year && (
                    <p className="text-sm text-muted-foreground">
                        {book.first_publish_year}
                    </p>
                )}
            </div>
        </div>
    )
}
