"use client";

import { Ruler } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// [size EU, chiều dài bàn chân (cm)]
const ADULTS = [["35", "22"], ["36", "22,5"], ["37", "23,5"], ["38", "24"], ["39", "24,5"], ["40", "25"], ["41", "26"], ["42", "26,5"], ["43", "27,5"], ["44", "28"], ["45", "28,5"]];
const KIDS = [["24", "15"], ["25", "15,5"], ["26", "16"], ["27", "17"], ["28", "17,5"], ["29", "18"], ["30", "19"], ["31", "19,5"], ["32", "20,5"], ["33", "21"], ["34", "21,5"], ["35", "22"]];

const Table = ({ title, rows }: { title: string; rows: string[][] }) => (
  <table className="w-full self-start text-center text-sm">
    <caption className="pb-2 font-semibold">{title}</caption>
    <thead>
      <tr className="border-b">
        <th scope="col" className="py-1">Size EU</th>
        <th scope="col" className="py-1">Dài chân (cm)</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(([eu, cm]) => (
        <tr key={eu} className="border-b last:border-0">
          <td className="py-1">{eu}</td>
          <td className="py-1">{cm}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const SizeGuide: React.FC<{ kids: boolean }> = ({ kids }) => {
  const tables = [<Table key="adults" title="Người lớn" rows={ADULTS} />, <Table key="kids" title="Trẻ em" rows={KIDS} />];
  return (
    <Dialog>
      <DialogTrigger className="inline-flex items-center gap-1 text-sm underline underline-offset-4 hover:text-primary">
        <Ruler className="h-4 w-4" /> Hướng dẫn chọn size
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Hướng dẫn chọn size</DialogTitle>
          <DialogDescription>
            Đặt chân lên tờ giấy, đo từ gót đến ngón dài nhất rồi chọn size gần nhất. Nếu nằm giữa hai size, nên chọn size lớn hơn.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-6">{kids ? tables.reverse() : tables}</div>
      </DialogContent>
    </Dialog>
  );
};

export default SizeGuide;
