"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit, Trash } from "lucide-react";
import toast from "react-hot-toast";
import axios from "@/admin/lib/axios";
import { errorText } from "@/admin/lib/error-text";
import { AlertModal } from "@/admin/components/modals/alert-modal";
import { Button } from "@/admin/components/ui/button";

export function RowActions({ editHref, apiPath, name }: { editHref: string; apiPath: string; name: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    try {
      setLoading(true);
      await axios.delete(apiPath);
      router.refresh();
      toast.success("Đã xoá");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <div className="flex gap-1">
      <AlertModal isOpen={open} loading={loading} onClose={() => setOpen(false)} onConfirm={onDelete} description={`Xoá "${name}". Thao tác này không thể hoàn tác.`} />
      <Button asChild variant="ghost" size="icon">
        <Link href={editHref} aria-label={`Sửa ${name}`} title="Sửa">
          <Edit className="h-4 w-4" />
        </Link>
      </Button>
      <Button variant="ghost" size="icon" aria-label={`Xoá ${name}`} title="Xoá" onClick={() => setOpen(true)}>
        <Trash className="h-4 w-4 text-red-600" />
      </Button>
    </div>
  );
}
