import { FieldValues, Path, UseFormRegister } from "react-hook-form";

export interface PropsInput<T extends FieldValues> {
    label: string;
    type?: string | "text";
    placeholder?: string;
    error?: string;
    name: Path<T>;
    register: UseFormRegister<T>
}