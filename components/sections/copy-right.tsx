import { cn } from "@/lib/utils";

// pb lớn trên di động để thanh điều hướng nổi không che chữ.
const CopyRight = ({ className }: { className?: string }) => (
  <div className={cn("bg-black border-t border-gray/40 flex flex-col items-center gap-1 pt-4 pb-40 xl:pb-4 px-4 text-center", className)}>
    <p className="font-futura text-sm text-gray">© 2026 Wonders. Nội dung chỉ mang tính minh hoạ.</p>
    <p className="font-futura text-sm text-gray">
      Website demo bởi{" "}
      <a href="https://www.kat-solutions.net" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
        Kat Solutions
      </a>
    </p>
  </div>
);

export default CopyRight;
