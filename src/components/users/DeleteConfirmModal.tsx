import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { DeleteConfirmModalProps } from '@/types/components/users';

export default function DeleteConfirmModal({ open, onClose, onConfirm, users, }: DeleteConfirmModalProps) {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="w-[90vw] max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-red-500">
                        <Trash2 size={18} />
                        Confirmar eliminación
                    </DialogTitle>
                    <DialogDescription>
                        Esta acción no se puede deshacer.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-3 px-2">
                    <p className="text-sm">
                        ¿Estás seguro que deseas eliminar{' '}
                        <span className="font-semibold">{users.length} usuario(s)</span>?
                    </p>

                    {/* lista de usuarios a eliminar */}
                    <div className="rounded-md border divide-y max-h-40 overflow-y-auto">
                        {users.map((user) => (
                            <div key={user.id} className="flex flex-col items-center gap-1 px-3 py-2">
                                <p className="text-sm font-medium">
                                    {user.first_name} {user.last_name}
                                </p>
                                <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <DialogFooter>
                    <Button className="cursor-pointer" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button className="cursor-pointer" variant="destructive" onClick={onConfirm}>
                        Eliminar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}