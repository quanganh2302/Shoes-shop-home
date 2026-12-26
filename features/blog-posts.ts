// Nội dung blog của bản demo. Thêm bài: thêm một phần tử vào mảng này.
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  sections: { heading: string; text: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "chon-giay-chay-bo-dau-tien",
    title: "Chọn đôi giày chạy bộ đầu tiên",
    date: "12/12/2026",
    image: "/images/site/blog-1.webp",
    excerpt: "Ba điều nên để ý trước khi bắt đầu chạy: độ đệm, độ vừa chân và mặt đường bạn hay chạy.",
    sections: [
      { heading: "Đệm vừa đủ", text: "Người mới chạy thường hợp với đế đệm dày vừa phải. Đệm giúp giảm chấn khi tiếp đất, nhưng quá mềm có thể khiến cổ chân kém vững." },
      { heading: "Chừa chỗ cho ngón chân", text: "Bàn chân thường nở nhẹ khi vận động lâu. Hãy để khoảng trống bằng chừng một đầu ngón tay ở mũi giày, gót vẫn ôm và không trượt." },
      { heading: "Đúng mặt đường", text: "Đường nhựa và máy chạy cần đế êm, linh hoạt. Đường đất hay đá cần đế gai bám tốt và mũi giày chắc chắn hơn." },
    ],
  },
  {
    slug: "ve-sinh-sneaker-tai-nha",
    title: "Vệ sinh sneaker tại nhà đúng cách",
    date: "28/11/2026",
    image: "/images/site/blog-2.webp",
    excerpt: "Vài bước đơn giản giúp đôi giày sạch lâu mà không bong keo hay ố vàng.",
    sections: [
      { heading: "Làm sạch khô trước", text: "Tháo dây và lót giày, dùng bàn chải mềm phủi bụi đất. Bước này tránh cho bụi ngấm sâu khi gặp nước." },
      { heading: "Dùng ít nước", text: "Chấm khăn vào nước xà phòng nhẹ rồi lau từng vùng. Không ngâm cả đôi và không cho vào máy giặt." },
      { heading: "Phơi nơi thoáng gió", text: "Nhét giấy trắng vào trong để giữ form, để giày khô tự nhiên trong bóng râm. Tránh máy sấy và nắng gắt." },
    ],
  },
  {
    slug: "do-size-giay-cho-be",
    title: "Đo size giày cho bé tại nhà",
    date: "09/11/2026",
    image: "/images/site/blog-3.webp",
    excerpt: "Chỉ cần một tờ giấy, cây bút và thước kẻ là đủ để chọn giày vừa chân cho con.",
    sections: [
      { heading: "Đo vào cuối ngày", text: "Bàn chân hơi to hơn vào buổi chiều. Cho bé đứng thẳng trên tờ giấy, mang loại tất bé hay dùng." },
      { heading: "Vẽ và đo cả hai chân", text: "Giữ bút thẳng đứng, vẽ viền bàn chân rồi đo từ gót đến ngón dài nhất. Lấy số của chân dài hơn." },
      { heading: "Cộng thêm khoảng lớn", text: "Chừa thêm khoảng 1 cm để chân bé phát triển và kiểm tra lại size sau vài tháng." },
    ],
  },
  {
    slug: "phoi-do-voi-sneaker-trang",
    title: "Một đôi sneaker trắng, nhiều cách phối",
    date: "21/10/2026",
    image: "/images/site/blog-4.webp",
    excerpt: "Từ đi làm đến đi chơi cuối tuần, sneaker trắng hiếm khi làm bạn khó nghĩ.",
    sections: [
      { heading: "Đi làm", text: "Quần tây ống đứng cùng áo sơ mi đơn sắc và sneaker trắng tạo vẻ gọn gàng mà vẫn thoải mái." },
      { heading: "Dạo phố", text: "Quần jean và áo thun là công thức quen thuộc. Thêm một chiếc áo khoác mỏng để bộ đồ có điểm nhấn." },
      { heading: "Cuối tuần", text: "Váy suông hoặc quần short kết hợp tất cổ cao giúp tổng thể trẻ trung, dễ vận động." },
    ],
  },
];

export const getBlogPost = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);
