import BlogItem from "@/components/blocks/blog-item";
import PageBreadcrumb from "@/components/layout/page-breadcrumb";
import { BLOG_POSTS } from "@/features/blog-posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tin tức | Wonders Shop",
  description: "Cách chọn size, bảo quản và phối đồ với giày từ Wonders.",
  path: "/blogs",
});

const Blogs = () => (
  <div className="container py-4 pb-16">
    <PageBreadcrumb items={[{ label: "Tin tức" }]} />
    <h1 className="font-futura font-semibold md:text-[40px] text-[32px] mt-4">Tin tức</h1>
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-12 mt-8">
      {BLOG_POSTS.map((post) => (
        <BlogItem key={post.slug} post={post} />
      ))}
    </div>
  </div>
);

export default Blogs;
