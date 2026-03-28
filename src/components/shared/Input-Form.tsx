import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PropsInput } from "@/types/components/input"
import { FieldValues } from "react-hook-form"

export function InputDemo<T extends FieldValues>({ label, type, placeholder, error, name, register }: PropsInput<T>) {
    return (
        <Field>
            <FieldLabel htmlFor="input-demo-api-key" className="text-md text-black/80">{label}</FieldLabel>
            <Input 
                type={type}    
                placeholder={placeholder}
                {...register(name)}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </Field>
    )
}
