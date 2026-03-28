
import { PostFormValues } from "@/lib/schemas/post.schema";
import { Post } from "../services/posts";

export interface PostFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: PostFormValues) => void;
  initialData?: Post;
  isPending?: boolean;
}

export interface PostCardProps {
    post: Post;
    isAdmin: boolean;
}