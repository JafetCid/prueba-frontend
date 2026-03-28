import { Book } from "../services/books";

export interface BookCardProps {
    book: Book;
    onClick: () => void;
}

export interface BookDetailProps {
    book: Book;
    onClose: () => void;
}