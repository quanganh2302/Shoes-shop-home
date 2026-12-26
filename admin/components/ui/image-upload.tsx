/* eslint-disable @next/next/no-img-element */
"use client";
import { useState, useEffect } from "react";
import { ImagePlus, Trash } from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";
import { assetUrl } from "@/lib/format";
import { Button } from "@/admin/components/ui/button";
import { Input } from "@/admin/components/ui/input";

const hasCloudinary = Boolean(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
// Link ngoài, hoặc ảnh có sẵn trong public/images
const isImageLink = (url: string) => /^(https?:\/\/|\/images\/)\S+$/.test(url);

interface ImageUploadProps {
  disabled?: boolean;
  onChange: (value: string) => void;
  onRemove: (value: string) => void;
  value: string[];
}

const ImageUpload: React.FC<ImageUploadProps> = ({ disabled, onChange, onRemove, value }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const add = () => {
    if (!isImageLink(url.trim())) return;
    onChange(url.trim());
    setUrl("");
  };

  return (
    <div>
      {value.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-4">
          {value.map((src) => (
            <div key={src} className="relative h-40 w-40 overflow-hidden rounded-md border">
              <Button type="button" disabled={disabled} onClick={() => onRemove(src)} variant="destructive" size="icon" aria-label="Xoá ảnh" className="absolute right-2 top-2 z-10">
                <Trash className="h-4 w-4" />
              </Button>
              <img src={assetUrl(src)} alt="Ảnh sản phẩm" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}

      {!hasCloudinary ? (
        // Chưa cấu hình Cloudinary: dán link ảnh thay vì tải file lên.
        <div className="flex max-w-lg gap-2">
          <Input
            value={url}
            disabled={disabled}
            aria-label="Link ảnh"
            placeholder="https://... hoặc /images/..."
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault(); // không gửi cả form
              add();
            }}
          />
          <Button type="button" variant="secondary" disabled={disabled || !isImageLink(url.trim())} onClick={add}>
            Thêm ảnh
          </Button>
        </div>
      ) : (
        <CldUploadWidget options={{ multiple: true }} onSuccess={(result: any) => onChange(result.info.secure_url)} uploadPreset="a0o0tdoq">
          {({ open }) => (
            <Button type="button" disabled={disabled} variant="secondary" onClick={() => open()}>
              <ImagePlus className="mr-2 h-4 w-4" />
              Tải ảnh lên
            </Button>
          )}
        </CldUploadWidget>
      )}
    </div>
  );
};

export default ImageUpload;
