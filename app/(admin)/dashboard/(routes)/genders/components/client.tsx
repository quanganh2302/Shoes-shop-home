"use client";

import { Button } from "@/admin/components/ui/button";
import { DataTable } from "@/admin/components/ui/data-table";
import { Heading } from "@/admin/components/ui/heading";
import { Separator } from "@/admin/components/ui/separator";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { GenderColumn, columns } from "./columns";
import { ApiList } from "@/admin/components/ui/api-list";

interface GenderClientProps {
  data: GenderColumn[];
}

export const GenderClient: React.FC<GenderClientProps> = ({ data }) => {
  const router = useRouter();
  return (
    <>
      <div className="flex items-center justify-between">
        <Heading
          title={`Genders (${data.length})`}
          description="Manage genders for your store"
        />
        <Button onClick={() => router.push(`/dashboard/genders/new`)}>
          <Plus className="mr-2 h-4 w-4" />
          Add new
        </Button>
      </div>
      <Separator />
      <DataTable searchKey="name" data={data} columns={columns} />

      <Separator />
      <ApiList entityName="genders" entityIdName="genderId" />
    </>
  );
};
