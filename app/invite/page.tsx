"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { ArrowLeft, Check, Copy, Download, Link2, QrCode, UserPlus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useHackathonState } from "@/lib/use-hackathon-state";

export default function InvitePage() {
  const { settings } = useHackathonState();
  const [copied, setCopied] = useState(false);
  const [qrSrc, setQrSrc] = useState("");

  const inviteUrl = useMemo(() => {
    if (typeof window === "undefined") {
      return `/join?code=${settings.inviteCode}`;
    }
    return `${window.location.origin}/join?code=${settings.inviteCode}`;
  }, [settings.inviteCode]);

  useEffect(() => {
    QRCode.toDataURL(inviteUrl, {
      margin: 1,
      width: 360,
      color: {
        dark: "#0b1c30",
        light: "#ffffff"
      }
    }).then(setQrSrc);
  }, [inviteUrl]);

  async function copyLink() {
    await navigator.clipboard?.writeText(inviteUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <AppShell backHref="/admin">
      <div className="page-shell">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-lg bg-brand-indigo/10 px-3 py-2 text-xs font-black uppercase text-brand-indigo">
            <Link2 size={15} />
            Invite Link
          </p>
          <h1 className="font-display text-4xl font-black text-brand-navy sm:text-5xl">초대 링크 확인</h1>
          <p className="mt-3 text-base font-semibold leading-7 text-slate-500">
            팀원들에게 링크나 QR 코드를 공유하여 참가자 등록 화면으로 초대하세요.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <section className="flex flex-col items-center justify-center rounded-panel border border-slate-200 bg-white p-6 text-center shadow-ambient transition hover:shadow-lift">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-surface-low text-brand-indigo">
              <Link2 size={32} />
            </div>
            <h2 className="font-display text-2xl font-black text-brand-navy">초대 링크</h2>
            <div className="my-6 flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface-base p-4">
              <span className="min-w-0 truncate text-sm font-bold text-slate-500">{inviteUrl}</span>
              <button
                type="button"
                className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-brand-indigo transition hover:bg-brand-indigo/10"
                onClick={copyLink}
                aria-label="초대 링크 복사"
              >
                {copied ? <Check size={19} /> : <Copy size={19} />}
              </button>
            </div>
            <button
              type="button"
              onClick={copyLink}
              className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-indigo px-5 py-3 font-bold text-white shadow-ambient transition hover:bg-brand-indigo2 active:scale-[0.98]"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? "복사 완료" : "링크 복사하기"}
            </button>
          </section>

          <section className="flex flex-col items-center justify-center rounded-panel border border-slate-200 bg-white p-6 text-center shadow-ambient transition hover:shadow-lift">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-surface-low text-brand-indigo">
              <QrCode size={34} />
            </div>
            <h2 className="font-display text-2xl font-black text-brand-navy">QR 코드</h2>
            <div className="my-6 rounded-2xl border border-line bg-white p-4 shadow-sm">
              {qrSrc ? (
                <Image src={qrSrc} alt="TeamMatching CLAW invite QR code" width={164} height={164} />
              ) : (
                <div className="h-[164px] w-[164px] animate-pulse rounded-xl bg-slate-100" />
              )}
            </div>
            <a
              href={qrSrc || inviteUrl}
              download="teammatching-claw-invite-qr.png"
              className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-brand-indigo bg-white px-5 py-3 font-black text-brand-indigo transition hover:bg-brand-indigo/5"
            >
              <Download size={18} />
              QR 코드 저장
            </a>
          </section>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/admin"
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 font-bold text-brand-navy transition hover:bg-surface-low active:scale-[0.98]"
          >
            <ArrowLeft size={18} />
            관리자 페이지로 돌아가기
          </Link>
          <Link
            href={`/join?code=${settings.inviteCode}`}
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-3 font-bold text-white shadow-ambient transition hover:bg-red-500 active:scale-[0.98]"
          >
            <UserPlus size={18} />
            참가자 등록 미리보기
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
