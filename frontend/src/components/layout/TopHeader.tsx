"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export const TopHeader: React.FC = () => {
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className='app-header'>
      <div className='header-inner'>
        <div className='brand'>
          <Link href='/' aria-label='ホームに移動' className='logo-link'>
            <Image
              src='/logo/logo.png'
              alt='ロゴ'
              className='logo'
              width={60}
              height={60}
            />
          </Link>
          <div>
            <h1 className='title'>デジタル備蓄棚</h1>
            <div className='subtitle'>Digital Stockpile Shelf</div>
          </div>
        </div>
      </div>

      <div className='header-divider' />

      <nav className='header-nav' aria-label='メインナビゲーション'>
        <Link
          href='/'
          className={`header-btn ${isActive("/") ? "active" : ""}`}
          aria-current={isActive("/") ? "page" : undefined}
        >
          準備
        </Link>
        <Link
          href='/stock'
          className={`header-btn ${isActive("/stock") ? "active" : ""}`}
          aria-current={isActive("/stock") ? "page" : undefined}
        >
          備蓄管理
        </Link>
        <Link
          href='/purchase'
          className={`header-btn ${isActive("/purchase") ? "active" : ""}`}
          aria-current={isActive("/purchase") ? "page" : undefined}
        >
          購入
        </Link>
      </nav>

      <style>{`
        .app-header{ width:100%; background:#000; color:#fff; position:sticky; top:0; z-index:1000; box-sizing:border-box; padding:16px; }
        .header-inner{ display:flex; align-items:center; justify-content:space-between; gap:24px; }
        .brand{ display:flex; align-items:center; gap:12px; }
        .logo{ height:60px; width:auto; object-fit:contain; }
        .title{ margin:0; font-size:2rem; line-height:1; }
        .subtitle{ font-size:0.75rem; opacity:0.85; }
        .header-divider{ margin-top:12px; border-bottom:1px solid rgba(255,255,255,0.9); width:100%; }
        .header-nav{ display:flex; gap:12px; margin-top:12px; }
        .header-btn{ display:inline-block; padding:8px 14px; border-radius:8px; border:1px solid #fff; color:#fff; background:transparent; text-decoration:none; font-weight:500; transition: background 120ms ease, color 120ms ease, transform 80ms ease; user-select:none; }
        .header-btn:hover{ background: rgba(255,255,255,0.12); }
        .header-btn:active, .header-btn:focus{ background:#fff; color:#000; outline:none; }
        .header-btn.active{ background:#fff; color:#000; }
        @media (max-width:720px){ .header-inner{ flex-direction:column; align-items:flex-start; gap:8px; } .header-nav{ width:100%; justify-content:flex-start; gap:8px; flex-wrap:wrap; margin-top:8px; } }
      `}</style>
    </header>
  );
};
