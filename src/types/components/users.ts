import { ReqResUser } from "../services/user";

export interface UsersTableProps {
    data: ReqResUser[];
}


export interface DeleteConfirmModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    users: ReqResUser[];
}