'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PostFormModalProps } from '@/types/components/posts';
import { PostFormValues, postSchema } from '@/lib/schemas/post.schema';

export default function PostFormModal({ open, onClose, onSubmit, initialData, isPending, }: PostFormModalProps) {

  const isEditing = !!initialData;
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: initialData?.title || '',
      body: initialData?.body || '',
    },
  });

  // resetea el form cuando cambia el post a editar
  useEffect(() => {
    reset({
      title: initialData?.title || '',
      body: initialData?.body || '',
    });
  }, [initialData, reset]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="overflow-hidden">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Editar Post' : 'Nuevo Post'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Modifica los campos del post' : 'Completa los campos para crear un nuevo post'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <Input
              placeholder="Título del post"
              {...register('title')}
            />
            {errors.title && (
              <p className="text-xs text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <Textarea
              placeholder="Contenido del post"
              rows={4}
              className="resize-none w-full"
              {...register('body')}
            />
            {errors.body && (
              <p className="text-xs text-red-500 wrap-break-word">{errors.body.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} className="cursor-pointer">
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending} className="cursor-pointer">
              {isPending ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear post'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}