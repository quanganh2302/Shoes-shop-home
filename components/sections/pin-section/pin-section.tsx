import { cn } from "@/lib/utils";
import "./pin-section.scss";
import ModalImg from "@/public/images/modal.jpg";
import PinItem from "@/components/blocks/pin-item";
import { ShopProduct } from "@/lib/shop-types";

interface PinSectionProps {
  products: ShopProduct[];
  className?: string;
}

const PinSection: React.FC<PinSectionProps> = ({ products, className }) => (
  <div className={cn("pinImage relative", className)}>
    <img className="w-full" src={ModalImg.src} alt="Ảnh phối đồ cùng giày Wonders" />
    {products[0] && <PinItem product={products[0]} />}
  </div>
);

export default PinSection;
