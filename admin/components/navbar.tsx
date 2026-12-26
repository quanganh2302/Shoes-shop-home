"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { MainNav } from "@/admin/components/main-nav";

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return <div className="flex h-full flex-col bg-[#080a12] text-[#d0d9fb]"><Link href="/dashboard" onClick={onNavigate} className="border-b border-[#2c344f] px-6 py-6"><span className="block font-heading text-2xl font-bold tracking-tight text-white">Wonders.</span><span className="mt-1 block text-xs text-[#a5afce]">by Kat Solutions</span></Link><div className="flex-1 overflow-y-auto px-3 py-5"><MainNav onNavigate={onNavigate} /></div></div>;
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <><aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-[#2c344f] lg:block"><Sidebar /></aside>
    <header className="flex h-16 items-center gap-3 border-b bg-white px-5 lg:hidden"><Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><button type="button" aria-label="Mở menu" className="rounded-md p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2c344f]"><Menu className="h-5 w-5" /></button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-40 bg-[#04060c]/60" /><Dialog.Content className="fixed inset-y-0 left-0 z-50 w-[min(85vw,280px)] outline-none" aria-describedby={undefined}><Dialog.Title className="sr-only">Điều hướng</Dialog.Title><Dialog.Close className="absolute right-4 top-5 z-10 rounded p-2 text-[#d0d9fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label="Đóng menu">×</Dialog.Close><Sidebar onNavigate={() => setOpen(false)} /></Dialog.Content></Dialog.Portal></Dialog.Root><span className="font-heading text-lg font-bold">Wonders</span></header></>;
}
