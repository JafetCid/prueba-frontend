type Role = 'admin' | 'user';

interface AuthUser {
    email: string;
    role: Role;
}

export interface AuthState {
    token: string | null;
    user: AuthUser | null;
    setLogin: (token: string, email: string) => void;
    logout: () => void;
    favorites: number[];
    toggleFavorite: (postId: number) => void;
}