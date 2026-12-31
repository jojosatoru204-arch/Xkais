"use client";
import Link from "next/link";
import { useState } from "react";
const links = [["/features","Tính năng"],["/models","Model"],["/pricing","Bảng giá"],["/docs","Tài liệu"],["/about","Giới thiệu"],["/contact","Liên hệ"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-(--line)">
      <div className="wrap flex flex-wrap items-center justify-between py-3">
        <Link href="/" onClick={() => setOpen(false)} className="text-xl font-bold no-underline">XKAIS</Link>
        <button className="btn md:hidden" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Đóng" : "Menu"}</button>
        <nav id="nav" className={`${open ? "flex" : "hidden"} w-full flex-col md:flex md:w-auto md:flex-row`}>
          {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="px-3 py-3 no-underline">{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}