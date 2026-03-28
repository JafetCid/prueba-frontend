'use client';

import Image from "next/image";

import { BookDetailProps } from "@/types/components/books";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";

export default function BookDetails({ book, onClose }: BookDetailProps) {

    const coverUrl = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
        : null;

    return (
        <Dialog open={!!book} onOpenChange={onClose}>
            <DialogContent className="w-[90vw] max-w-md max-h-[90dvh] overflow-y-auto rounded-lg">
                <DialogHeader>
                    <DialogTitle className="capitalize mt-5">{book.title}</DialogTitle>
                    <DialogDescription>
                        Detalles del libro seleccionado
                    </DialogDescription>
                </DialogHeader>
                <div className="flex gap-4">
                    {coverUrl && (
                        <div className="shrink-0">
                            <Image
                                src={coverUrl}
                                alt={book.title}
                                width={90}
                                height={130}
                                style={{ height: 'auto', width: 'auto' }} 
                                className="rounded object-cover"
                            />
                        </div>
                    )}

                    <div className="space-y-2 text-sm min-w-0">
                        {book.author_name && (
                            <div>
                                <p className="font-medium">Autor(es)</p>
                                <p className="text-muted-foreground">
                                    {Array.isArray(book.author_name)
                                        ? book.author_name.join(', ')
                                        : book.author_name}
                                </p>
                            </div>
                        )}
                        {book.first_publish_year && (
                            <div>
                                <p className="font-medium">Primera publicación</p>
                                <p className="text-muted-foreground">{book.first_publish_year}</p>
                            </div>
                        )}
                        {book.number_of_pages_median && (
                            <div>
                                <p className="font-medium">Páginas</p>
                                <p className="text-muted-foreground">{book.number_of_pages_median}</p>
                            </div>
                        )}
                        {book.subject && (
                            <div>
                                <p className="font-medium">Temas</p>
                                <p className="text-muted-foreground line-clamp-3">
                                    {book.subject.slice(0, 5).join(', ')}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
