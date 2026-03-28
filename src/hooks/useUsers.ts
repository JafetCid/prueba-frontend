import { getUsersService } from "@/services/users.service";
import { useQuery } from "@tanstack/react-query"

export const useUsers = (page: number) => {
    return useQuery({
       queryKey: ['users', page] , // Si page cambia, se vuelve a ejecutar el fetch
       queryFn: () => getUsersService(page),
    });
}