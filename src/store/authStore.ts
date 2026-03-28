import { create } from 'zustand';
import Cookies from 'js-cookie';

import { AuthState } from '@/types/store/auth';
import { persist } from 'zustand/middleware';

//  Store global de autenticación
//  Usa el middleware persist de Zustand para mantener el estado entre recargas de página sin necesidad de volver a hacer login

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // intentamos leer la cookie al iniciar
      token: Cookies.get('accessToken') || null,
      user: null,
      favorites: [],

      setLogin: (token, email) => {
        Cookies.set('accessToken', token, { expires: 1 }); // dura 1 dia

        // simulamos el rol basado en el email
        const role = email == 'eve.holt@reqres.in' ? 'admin' : 'user';

        set({ token, user: { email, role } });
      },

      logout: () => {
        // Eliminamos el accessToken desde el cliente
        // El refreshToken (HttpOnly) se elimina desde el servidor en el Route Handler /api/auth/logout ya que las cookies
        // HttpOnly no son accesibles desde JavaScript
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        set({ token: null, user: null, favorites: [] });
      },

      toggleFavorite: (postId) => set((state) => ({
        // si el post ya es favorito lo removemos, si no lo agregamos
        favorites: state.favorites.includes(postId)
          ? state.favorites.filter((id) => id !== postId)
          : [...state.favorites, postId],
      })),
    }),
    {
      name: 'auth-storage', // clave en localStorage
      partialize: (state) => ({
        user: state.user,       // persistimos el usuario y rol
        favorites: state.favorites, // persistimos los favoritos
      }),
    }
  )
);