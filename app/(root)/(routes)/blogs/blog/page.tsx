import { permanentRedirect } from "next/navigation";

export default function OldBlogPage() {
  permanentRedirect("/blogs");
}
