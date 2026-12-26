"use client";

import { Button } from "@/admin/components/ui/button";
import { DataTable } from "@/admin/components/ui/data-table";
import { Heading } from "@/admin/components/ui/heading";
import { Separator } from "@/admin/components/ui/separator";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { RoleColumn, columns } from "./columns";
import { ApiList } from "@/admin/components/ui/api-list";

interface RoleClientProps {
  data: RoleColumn[];
}

export const RoleClient: React.FC<RoleClientProps> = ({ data }) => {
  const router = useRouter();
  return (
    <>
      <div className="flex items-center justify-between">
        <Heading
          title={`Roles (${data.length})`}
          description="Manage Roles for your store"
        />
        <Button onClick={() => router.push(`/dashboard/roles/new`)}>
          <Plus className="mr-2 h-4 w-4" />
          Add new
        </Button>
      </div>
      <Separator />
      <DataTable searchKey="key" data={data} columns={columns} />
      <Separator />
      <ApiList entityName="roles" entityIdName="roleId" />
    </>
  );
};
