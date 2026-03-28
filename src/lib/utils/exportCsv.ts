import { ReqResUser } from "@/types/services/user";

export const exportUsersToCSV = (users: ReqResUser[]) => {
    // definimos los encabezados 
    const headers = ['Id', 'Nombre', 'Apellido', 'Email', 'Rol'];

    // convertimos cada usuario a una fila
    const rows = users.map((user) => {
        const role = user.id % 2 === 0 ? 'admin' : 'user';
        return [
            user.id,
            user.first_name,
            user.last_name,
            user.email,
            role
        ];
    });

    // unimos los encabezados y las filas en formato CSV
    const csvContent = [
        headers.join(','), // Id, Nombre, Apellido, Email, Role
        ...rows.map((row) => row.join(',')),
    ].join('\n');

    // creamos un blob (archivo en memoria) con el contenido
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

    // creamos una url temporal para el archivo
    const url = URL.createObjectURL(blob);

    // creamos un link invisible y lo clickeamos para forzar la descarga
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'usuarios.csv');
    document.body.appendChild(link);
    link.click();

    // limpiamos el link y la url temporal
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}