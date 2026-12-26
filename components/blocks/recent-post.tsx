import Link from "next/link";
import { BlogPost } from "@/features/blog-posts";
import { assetUrl } from "@/lib/format";

const RecentPost = ({ post }: { post: BlogPost }) => (
  <Link href={`/blogs/${post.slug}`} className="group flex items-start gap-4 w-full">
    <img src={assetUrl(post.image)} alt={post.title} className="object-cover w-4/12 h-[80px] bg-primary-primary50" />
    <div className="w-8/12">
      <p className="font-futura text-sm text-gray">{post.date}</p>
      <p className="font-futura text-base group-hover:text-primary">{post.title}</p>
    </div>
  </Link>
);

export default RecentPost;
