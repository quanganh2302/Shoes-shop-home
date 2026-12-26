"use client";

import { SendHorizontal } from "lucide-react";
import toast from "react-hot-toast";

const NewsletterForm = () => (
  <form
    className="w-full max-w-sm flex items-center border border-gray rounded-sm mt-4 pr-2"
    onSubmit={(event) => {
      event.preventDefault();
      event.currentTarget.reset();
      toast.success("Cảm ơn bạn đã đăng ký! (Bản demo, không gửi email.)");
    }}
  >
    <input
      type="email"
      required
      aria-label="Email của bạn"
      placeholder="Email của bạn"
      className="grow min-w-0 bg-transparent px-3 py-2 font-futura text-white outline-none"
    />
    <button type="submit" aria-label="Đăng ký" className="text-gray hover:text-white">
      <SendHorizontal className="w-6 h-6" />
    </button>
  </form>
);

export default NewsletterForm;
