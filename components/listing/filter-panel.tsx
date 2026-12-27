"use client";

import { useId } from "react";
import { Check } from "lucide-react";
import CheckBoxCustom from "@/components/blocks/check-box";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { formatVnd } from "@/lib/format";
import { cn } from "@/lib/utils";
import { facetsOf, FilterState, ListKey, PRICE_STEP, toggleValue } from "./filter";

interface Props {
  facets: ReturnType<typeof facetsOf>;
  filter: FilterState;
  onChange: (next: FilterState) => void;
}

const Section = ({ value, title, children }: { value: string; title: string; children: React.ReactNode }) => (
  <AccordionItem value={value} className="border-b border-borderLine">
    <AccordionTrigger className="font-futura text-base font-semibold">{title}</AccordionTrigger>
    <AccordionContent>{children}</AccordionContent>
  </AccordionItem>
);

const FilterPanel = ({ facets, filter, onChange }: Props) => {
  // Bộ lọc có thể được vẽ hai nơi (cột trái và ngăn kéo) nên id phải khác nhau
  const uid = useId();
  const toggle = (key: ListKey, value: string) => onChange(toggleValue(filter, key, value));

  const checkList = (key: ListKey, options: string[]) => (
    <div className="space-y-3">
      {options.map((option) => (
        <CheckBoxCustom
          key={option}
          id={`${uid}-${key}-${option}`}
          checked={filter[key].includes(option)}
          onCheckedChange={() => toggle(key, option)}
        >
          {option}
        </CheckBoxCustom>
      ))}
    </div>
  );

  const [min, max] = facets.price;
  const price = filter.price ?? facets.price;

  return (
    <Accordion type="multiple" defaultValue={["types", "sizes", "colors", "price"]} className="w-full">
      <Section value="types" title="Loại sản phẩm">{checkList("types", facets.types)}</Section>
      <Section value="brands" title="Thương hiệu">{checkList("brands", facets.brands)}</Section>
      <Section value="colors" title="Màu sắc">
        <div className="flex flex-wrap gap-3 p-1">
          {facets.colors.map(([name, value]) => {
            const selected = filter.colors.includes(name);
            return (
              <button
                key={name}
                type="button"
                title={name}
                aria-label={name}
                aria-pressed={selected}
                onClick={() => toggle("colors", name)}
                style={{ backgroundColor: value }}
                className={cn(
                  "w-10 h-10 rounded-full border flex items-center justify-center",
                  selected ? "border-primary ring-2 ring-primary ring-offset-2" : "border-borderLine"
                )}
              >
                {selected && <Check className="w-5 h-5 text-white mix-blend-difference" />}
              </button>
            );
          })}
        </div>
      </Section>
      {facets.sizes.length > 0 && (
        <Section value="sizes" title="Size">
          <div className="flex flex-wrap gap-2 p-1">
            {facets.sizes.map((size) => {
              const selected = filter.sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggle("sizes", size)}
                  className={cn(
                    "min-w-14 px-2 h-9 rounded-md border border-primary-primary200 font-futura text-base hover:border-primary",
                    selected && "bg-primary text-primary-foreground"
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </Section>
      )}
      {facets.collections.length > 0 && (
        <Section value="collections" title="Bộ sưu tập">{checkList("collections", facets.collections)}</Section>
      )}
      {max > min && (
        <Section value="price" title="Khoảng giá">
          <Slider
            className="my-3"
            min={min}
            max={max}
            step={PRICE_STEP}
            value={[price[0], price[1]]}
            onValueChange={([from, to]) =>
              onChange({ ...filter, price: from === min && to === max ? null : [from, to] })
            }
          />
          <div className="flex justify-between font-futura text-sm">
            <span>{formatVnd(price[0])}</span>
            <span>{formatVnd(price[1])}</span>
          </div>
        </Section>
      )}
    </Accordion>
  );
};

export default FilterPanel;
