'use client';

import { useState } from "react";

import { Button } from "@/components/ui/button";
import UsersTable from "@/components/users/UsersTable";
import { useUsers } from "@/hooks/useUsers";

export default function page() {

  const [page, setPage] = useState<number>(1);
  const { data, isLoading, isError } = useUsers(page);

  if (isLoading) return (
    <div className="flex justify-center items-center text-muted-foreground">
      <p className="p-6">Cargando usuarios...</p>
    </div>
  );

  if (isError) return (
    <div className="p-6 flex flex-col items-center gap-3">
      <p className="text-red-500 font-medium">Error al cargar los usuarios</p>
      <p className="text-sm text-muted-foreground">Intenta recargar la página</p>
      <Button onClick={() => window.location.reload()}>
        Recargar
      </Button>
    </div>
  );

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Usuarios</h1>

      <UsersTable data={data?.data || []} />

      {/* paginación */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Página {data?.page} de {data?.total_pages}</p>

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
            disabled={page === data?.total_pages}
          >
            Siguiente
          </Button>
        </div>
      </div>
    </div>
  )
}
