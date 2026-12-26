import { cn } from "@/lib/utils";
import "./pin-section.scss";
import ModalImg from "@/public/images/modal.jpg";
import PinItem from "@/components/blocks/pin-item";
import { ShopProduct } from "@/lib/shop-types";

interface PinSectionProps {
  /** Đôi giày hiện ra khi bấm chấm đỏ */
  product: ShopProduct;
  className?: string;
}

const PinSection: React.FC<PinSectionProps> = ({ product, className }) => (
  <div className={cn("pinImage relative", className)}>
    <img className="w-full" src={ModalImg.src} alt="Ảnh phối đồ cùng giày Wonders" />
    <PinItem product={product} />
    <p className="absolute bottom-2 right-2 rounded-md bg-black/60 px-3 py-1.5 font-futura text-xs text-white sm:bottom-6 sm:right-8 sm:text-sm">
      Bấm vào chấm đỏ để xem giày
    </p>
  </div>
);

export default PinSection;
