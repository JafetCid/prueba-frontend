export interface Book {
    key: string;
    title: string;
    author_name?: string;
    first_publish_year?: string;
    cover_i: number;
    number_of_pages_median?: number;
    subject?: string[];
}

export interface BooksResponse {
    docs: Book[];
    numFound: number;
    start: number;
}

export interface BookFilters {
    query: string;
    author?: string;
    year?: string;
    page?: number;
}