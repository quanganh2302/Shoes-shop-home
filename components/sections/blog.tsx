import Link from "next/link";
import styles from "@/app/main.module.scss";
import textStyle from "@/lib/styles";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { BLOG_POSTS } from "@/features/blog-posts";
import { cn } from "@/lib/utils";
import BlogItem from "../blocks/blog-item";

const Blog = ({ className }: { className?: string }) => (
  <div className={className}>
    <div className="flex flex-col items-center justify-center mb-16">
      <p className={cn(textStyle.subTitle, "block mb-4")}>Kinh nghiệm chọn giày</p>
      <h2
        className={cn(
          textStyle.h2,
          "block text-center uppercase after:content-[''] after:w-28 after:h-1 after:bg-accent after:block after:relative after:left-1/2 after:-translate-x-1/2 after:top-4 text-primary"
        )}
      >
        Tin tức
      </h2>
    </div>
    <div className={styles.container}>
      <Carousel opts={{ align: "start", breakpoints: { "(min-width: 1280px)": { active: false } } }}>
        <CarouselContent>
          {BLOG_POSTS.map((post) => (
            <CarouselItem key={post.slug} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4 basis-full mb-2">
              <BlogItem post={post} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
    <div className="flex justify-center mt-4">
      <Link href="/blogs" className={cn(textStyle.base, styles.underlineTrans)}>
        Xem tất cả bài viết
      </Link>
    </div>
  </div>
);

export default Blog;
