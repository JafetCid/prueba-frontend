import { ReqResResponse } from "@/types/services/user";

export const getUsersService = async (page: number = 1): Promise<ReqResResponse> => {
    const response = await fetch(`/api/users?page=${page}`);

    if (!response.ok) {
        throw new Error("Error al obtener los usuarios");
    }

    return response.json();
}