'use client';

import { useState } from "react";
import Image from "next/image";
import { ColumnFiltersState, createColumnHelper, flexRender, getCoreRowModel, getFilteredRowModel, RowSelectionState, useReactTable } from "@tanstack/react-table";

import { toast } from "sonner";

import { ReqResUser } from "@/types/services/user";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Button } from "../ui/button";
import { Download, Trash2 } from "lucide-react";
import { exportUsersToCSV } from "@/lib/utils/exportCsv";
import { UsersTableProps } from "@/types/components/users";
import DeleteConfirmModal from "./DeleteConfirmModal";

// columnHelper nos ayuda a tipar las columnas con el tipo de dato
const columnHelper = createColumnHelper<ReqResUser>();

// definimos las columnas
const columns = [
    columnHelper.display({
        id: 'select',
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Seleccionar todos"
                className="border border-black/30 cursor-pointer"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Seleccionar fila"
                className="border border-black/30 cursor-pointer"
            />
        ),
    }),
    columnHelper.display({
        id: 'avatar',
        header: 'Avatar',
        cell: (info) => (
            <Image
                src={info.row.original.avatar}
                alt="avatar"
                width={36}
                height={36}
                className="rounded-full"
            />
        ),
    }),
    columnHelper.accessor('first_name', {
        header: 'Nombre',
        cell: (info) => info.getValue()
    }),
    columnHelper.accessor('last_name', {
        header: 'Apellido',
        cell: (info) => info.getValue()
    }),
    columnHelper.accessor('email', {
        header: 'Correo',
        cell: (info) => info.getValue()
    }),
    columnHelper.accessor((row) => row.id % 2 === 0 ? 'admin' : 'user', {
        id: 'role',
        header: 'Rol',
        cell: (info) => (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${info.getValue() === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
                {info.getValue()}
            </span>
        ),
        filterFn: (row, columnId, filterValue) => {
            if (filterValue === 'all') return true;
            const role = Number(row.original.id) % 2 === 0 ? 'admin' : 'user';
            return role === filterValue;
        }
    }),
];

export default function UsersTable({ data }: UsersTableProps) {

    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    // estado de seleccion: { "0": true, "2": true } las filas 0 y 2 seleccionadas
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

    // creamos la instancia de la tabla
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(), // necesario para filtros
        state: {
            globalFilter,
            columnFilters,
            rowSelection, // le pasamos el estado de selección
        },
        onGlobalFilterChange: setGlobalFilter,
        onColumnFiltersChange: setColumnFilters,
        onRowSelectionChange: setRowSelection, // actualizamos el estado
        globalFilterFn: 'includesString',
        enableRowSelection: true, // habilitamos la selección
    });

    // obtenemos los usuarios seleccionados 
    const selectedUsers = table.getSelectedRowModel().rows.map((row) => row.original);

    const handleBulkDelete = () => {
        // simulamos el borrado ya que ReqRes no tiene DELETE
        setIsDeleteModalOpen(true);
        // alert(`Se eliminarian ${selectedUsers.length} usuario ${selectedUsers.map(u => u.email).join(', ')}`);
        // // limpiamos la selección despues del borrado
        // setRowSelection({});
    }

    const handleConfirmDelete = () => {
        toast.success(`${selectedUsers.length} usuario(s) eliminado(s) correctamente`);
        setRowSelection({});
        setIsDeleteModalOpen(false);
    };

    const handleRoleFilter = (value: string) => {
        setColumnFilters((prev) => {
            // removemos el filtro del rol si existe y agregamos el nuevo
            const withoutRole = prev.filter((f) => f.id !== 'role');
            if (value === 'all') return withoutRole;
            return [...withoutRole, { id: 'role', value }];
        })
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-5 md:flex-row">
                <Input
                    placeholder="Buscador...."
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    className="max-w-xs"
                />

                <Select onValueChange={handleRoleFilter} defaultValue="all">
                    <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filtrar por rol" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="user">User</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                </Select>
                <div className="flex gap-5">
                    <Button
                        className="flex items-center gap-2 cursor-pointer w-fit"
                        onClick={() => exportUsersToCSV(data)}
                    >
                        <Download size={16} />
                        Exportar a CSV
                    </Button>

                    {/* boton de borrado masivo, solo visible si hay seleccionados */}
                    {selectedUsers.length > 0 && (
                        <Button
                            variant="destructive"
                            onClick={handleBulkDelete}
                            className="flex items-center gap-2 w-fit"
                        >
                            <Trash2 size={12} />
                            Eliminar ({selectedUsers.length})
                        </Button>
                    )}
                </div>

            </div>

            {/* contador de usuarios seleccionados */}
            {selectedUsers.length > 0 && (
                <p className="text-sm text-muted-foreground">
                    {selectedUsers.length} usuario seleccionado
                </p>
            )}

            {/* renderizamos usando los helpers de la tabla */}
            <div className="overflow-x-auto rounded-md border">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id} className="px-4 py-3 text-left font-medium">
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id} className={`border-t hover:bg-muted/30 transition-colors 
                                    ${row.getIsSelected() ? 'bg-muted/80' : ''}`}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="px-4 py-3">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-4 py-12 text-center">
                                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                        <p className="text-4xl">🤷‍♂️</p>
                                        <p className="font-medium">No se encontraron usuarios</p>
                                        <p className="text-xs">Intenta con otros filtros de búsqueda </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <DeleteConfirmModal
                open={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                users={selectedUsers}
            />
        </div>
    )
}
