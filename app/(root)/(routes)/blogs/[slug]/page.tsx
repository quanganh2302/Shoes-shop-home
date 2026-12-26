import { notFound } from "next/navigation";
import RecentPost from "@/components/blocks/recent-post";
import PageBreadcrumb from "@/components/layout/page-breadcrumb";
import { BLOG_POSTS, getBlogPost } from "@/features/blog-posts";
import { assetUrl } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: { slug: string };
}

export const generateMetadata = ({ params }: Props) => {
  const post = getBlogPost(params.slug);
  if (!post) return { title: "Không tìm thấy bài viết | Wonders Shop" };
  return pageMetadata({
    title: `${post.title} | Wonders Shop`,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    image: post.image,
    type: "article",
  });
};

const BlogPage = ({ params }: Props) => {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <div className="container py-4 pb-16">
      <PageBreadcrumb items={[{ label: "Tin tức", href: "/blogs" }, { label: post.title }]} />
      <div className="flex flex-col lg:flex-row gap-12 mt-8">
        <article className="lg:w-8/12">
          <p className="font-futura text-sm text-accent">{post.date} · Đội ngũ Wonders</p>
          <h1 className="font-futura font-bold text-3xl md:text-4xl mt-2">{post.title}</h1>
          <img
            src={assetUrl(post.image)}
            alt={post.title}
            className="w-full h-[260px] sm:h-[420px] object-cover mt-6 bg-primary-primary50"
          />
          <p className="font-futura text-lg mt-6">{post.excerpt}</p>
          {post.sections.map((section) => (
            <section key={section.heading} className="mt-8">
              <h2 className="font-futura text-2xl font-semibold">{section.heading}</h2>
              <p className="font-futura text-base leading-7 mt-2">{section.text}</p>
            </section>
          ))}
        </article>
        <aside className="lg:w-4/12">
          <h2 className="font-futura text-2xl font-bold mb-4">Bài viết liên quan</h2>
          <div className="space-y-5">
            {BLOG_POSTS.filter((other) => other.slug !== post.slug).map((other) => (
              <RecentPost key={other.slug} post={other} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogPage;
