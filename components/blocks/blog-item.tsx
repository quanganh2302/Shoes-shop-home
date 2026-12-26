import Link from "next/link";
import textStyle from "@/lib/styles";
import { BlogPost } from "@/features/blog-posts";
import { assetUrl } from "@/lib/format";
import { cn } from "@/lib/utils";

const BlogItem = ({ post, className }: { post: BlogPost; className?: string }) => (
  <Link href={`/blogs/${post.slug}`} className={cn("group block", className)}>
    <div
      style={{ backgroundImage: `url(${assetUrl(post.image)})` }}
      className="w-full h-[280px] bg-cover bg-no-repeat bg-center bg-primary-primary50 group-hover:opacity-90"
    />
    <div className="text-center p-2">
      <p className={cn(textStyle.sm, "text-accent")}>{post.date}</p>
      <h3 className={cn(textStyle.h4, "mt-1 group-hover:text-primary")}>{post.title}</h3>
      <p className={cn(textStyle.sm, "mt-2 text-gray")}>{post.excerpt}</p>
    </div>
  </Link>
);

export default BlogItem;
