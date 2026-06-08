import type { Metadata } from 'next';
import Link from 'next/link';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import {
  ArrowUpRight,
  Mail,
  Building2,
  ShieldCheck,
  CalendarDays,
} from 'lucide-react';

const display = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans-landing',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Smart Balai Kota — Sekretariat Daerah Provinsi DKI Jakarta',
  description:
    'Platform terintegrasi pengelolaan operasional pimpinan daerah Provinsi DKI Jakarta — surat, ruangan, protokol, dan agenda.',
};

const MODULES = [
  {
    roman: 'I',
    indo: 'Penanganan Surat',
    title: 'Tracking Surat Pimpinan',
    desc: 'Registrasi, verifikasi, disposisi multi-tujuan, dan jejak status surat Gubernur, Wakil Gubernur, dan Sekretaris Daerah — dalam satu jalur audit.',
    icon: Mail,
  },
  {
    roman: 'II',
    indo: 'Manajemen Ruangan',
    title: 'Reservasi Ruangan Balai Kota',
    desc: 'Kalender lintas ruangan, persetujuan terstruktur, dan deteksi bentrok di tingkat basis data — booking yang tidak pernah berlapis.',
    icon: Building2,
  },
  {
    roman: 'III',
    indo: 'Operasi Protokoler',
    title: 'Pendampingan VVIP & Protokol',
    desc: 'Perencanaan kegiatan VVIP, koordinasi empat tim protokol, dan daftar periksa pra–saat–pasca acara untuk presisi pelaksanaan.',
    icon: ShieldCheck,
  },
  {
    roman: 'IV',
    indo: 'Agenda Eksekutif',
    title: 'Penjadwalan Agenda Pimpinan',
    desc: 'Kalender pimpinan tersinkron Google dan Outlook, dengan pengingat email, WhatsApp, dan push pada interval kritis.',
    icon: CalendarDays,
  },
];

const STATS = [
  { value: 'IV', label: 'Modul Operasional', sub: 'Terhubung satu pusat data' },
  { value: 'VI', label: 'Tingkat Akses', sub: 'Dari Super Admin hingga Pimpinan' },
  { value: '100%', label: 'Aksi Tercatat', sub: 'Audit trail menyeluruh' },
  { value: '24/7', label: 'Layanan Berjalan', sub: 'Notifikasi realtime' },
];

const PRINSIP = [
  {
    no: '01',
    title: 'Setiap dokumen melewati jalur yang sama.',
    body: 'Diterima, diverifikasi, didisposisi, diproses, selesai. Tidak ada pintu samping. Tidak ada surat yang tertinggal.',
  },
  {
    no: '02',
    title: 'Konflik diselesaikan oleh basis data, bukan asumsi.',
    body: 'Reservasi yang berlapis ditolak pada lapisan terbawah sistem — sebelum sempat dijadwalkan.',
  },
  {
    no: '03',
    title: 'Yang tidak terlihat, tetap tercatat.',
    body: 'Setiap mutasi data — siapa, kapan, apa — disimpan dalam audit log yang dapat diaudit setiap waktu.',
  },
];

const CREAM = '#FAF6EE';
const PAPER = '#F2EAD7';
const INK = '#1A1814';
const RED = '#C8102E';

export default function Landing() {
  return (
    <div
      className={`${display.variable} ${sans.variable} relative min-h-screen overflow-x-clip`}
      style={{
        background: CREAM,
        color: INK,
        fontFamily: 'var(--font-sans-landing), system-ui, -apple-system, sans-serif',
      }}
    >
      <Grain />

      {/* Decorative flag-staff rules (only on large screens) */}
      <div
        className="hidden lg:block fixed left-6 top-0 bottom-0 w-px z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, transparent, ${RED} 20%, ${RED} 80%, transparent)`,
          opacity: 0.35,
        }}
      />
      <div
        className="hidden lg:block fixed right-6 top-0 bottom-0 w-px z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, transparent, ${RED} 20%, ${RED} 80%, transparent)`,
          opacity: 0.35,
        }}
      />

      {/* ── TOP BAR ───────────────────────────────────────────── */}
      <header
        className="relative z-20 border-b"
        style={{ borderColor: 'rgba(26,24,20,0.1)' }}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-0">
            <Seal />
            <div className="leading-tight min-w-0">
              <div className="text-[10px] tracking-[0.28em] uppercase opacity-60">
                Pemerintah Provinsi
              </div>
              <div
                className="font-semibold text-sm tracking-tight truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Daerah Khusus Ibukota Jakarta
              </div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.22em] uppercase opacity-70">
            <a href="#modul" className="hover:opacity-100 transition-opacity">
              Modul
            </a>
            <a href="#prinsip" className="hover:opacity-100 transition-opacity">
              Prinsip
            </a>
            <a
              href="http://localhost:3001/api/docs"
              target="_blank"
              rel="noopener"
              className="hover:opacity-100 transition-opacity"
            >
              Dokumentasi
            </a>
          </nav>
          <Link
            href="/login"
            className="group inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors"
            style={{ background: INK, color: CREAM }}
          >
            Masuk
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
          </Link>
        </div>
      </header>

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative z-0">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-20 pb-20 lg:pt-32 lg:pb-32 grid grid-cols-12 gap-6">
          {/* Vertical meta column */}
          <aside className="hidden lg:flex col-span-1 flex-col justify-between text-[10px] tracking-[0.3em] uppercase opacity-50 pt-2">
            <div>
              <div>MMXXVI</div>
              <div className="mt-1">Edisi · I</div>
            </div>
            <div className="-rotate-90 origin-left translate-y-32 whitespace-nowrap">
              Sekretariat Daerah · Pemprov DKI
            </div>
          </aside>

          {/* Hero copy */}
          <div className="col-span-12 lg:col-span-7 lg:col-start-2">
            <div
              className="text-[11px] tracking-[0.32em] uppercase mb-10 flex items-center gap-3"
              style={{ color: RED }}
            >
              <span className="h-px w-10" style={{ background: RED }} />
              Pengantar — I
            </div>

            <h1
              className="font-light tracking-[-0.025em] leading-[0.95]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.75rem, 6.8vw, 6.5rem)',
              }}
            >
              Operasional{' '}
              <em
                className="italic font-normal"
                style={{ color: RED }}
              >
                Balai&nbsp;Kota
              </em>
              ,
              <br />
              dirancang ulang.
            </h1>

            <p className="mt-10 max-w-xl text-base lg:text-lg leading-relaxed opacity-75">
              Smart Balai Kota menyatukan empat fungsi Sekretariat Daerah —
              penanganan surat pimpinan, reservasi ruangan, pendampingan VVIP,
              dan agenda Gubernur, Wakil Gubernur, dan Sekretaris Daerah — ke
              dalam satu platform yang ketat, terjamin, dan dapat diaudit.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/login"
                className="group inline-flex items-center gap-3 px-7 py-4 text-[11px] uppercase tracking-[0.28em] font-semibold transition-all"
                style={{ background: RED, color: CREAM }}
              >
                Masuk ke Sistem
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </Link>
              <a
                href="http://localhost:3001/api/docs"
                target="_blank"
                rel="noopener"
                className="text-sm tracking-wide border-b border-current pb-1 hover:opacity-60 transition-opacity"
              >
                Telusuri Dokumentasi API →
              </a>
            </div>

            {/* Tiny credentials hint */}
            <div className="mt-10 text-[11px] opacity-50 tracking-wide">
              Akses demo:{' '}
              <code
                className="font-mono"
                style={{ background: 'rgba(26,24,20,0.06)', padding: '2px 6px' }}
              >
                superadmin@balaikota.local
              </code>{' '}
              · <code className="font-mono">password123</code>
            </div>
          </div>

          {/* Monas illustration */}
          <div className="hidden lg:flex col-span-3 col-start-10 items-end justify-center">
            <div className="relative">
              <div
                className="absolute -inset-8 rounded-full opacity-[0.06] blur-3xl"
                style={{ background: RED }}
              />
              <Monas />
            </div>
          </div>
        </div>

        {/* Jakarta skyline silhouette */}
        <Skyline />
      </section>

      {/* ── STATS BAND (dark inversion) ───────────────────────── */}
      <section className="relative" style={{ background: INK, color: CREAM }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
          <div className="text-[11px] tracking-[0.32em] uppercase mb-14 opacity-60 flex items-center gap-3">
            <span
              className="h-px w-10"
              style={{ background: 'rgba(250,246,238,0.6)' }}
            />
            Dalam Angka — II
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 lg:gap-x-12">
            {STATS.map((s, i) => (
              <div key={s.label} className="relative">
                {i > 0 && (
                  <div className="hidden lg:block absolute -left-6 top-0 bottom-0 w-px bg-current opacity-15" />
                )}
                <div className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-5">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div
                  className="font-light leading-none mb-5"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(3rem, 7vw, 6rem)',
                  }}
                >
                  {s.value}
                </div>
                <div className="text-sm font-medium tracking-tight">
                  {s.label}
                </div>
                <div className="text-xs opacity-55 mt-1.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODULES (editorial alternating rows) ──────────────── */}
      <section id="modul" className="relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="grid grid-cols-12 gap-6 mb-16 lg:mb-24">
            <div className="col-span-12 lg:col-span-9 lg:col-start-2">
              <div
                className="text-[11px] tracking-[0.32em] uppercase mb-6 flex items-center gap-3"
                style={{ color: RED }}
              >
                <span className="h-px w-10" style={{ background: RED }} />
                Modul Operasional — III
              </div>
              <h2
                className="font-light tracking-[-0.022em] leading-[1.05]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.25rem, 4.2vw, 4rem)',
                }}
              >
                Empat lini fungsi{' '}
                <em className="italic">Sekretariat Daerah</em>, dijahit menjadi
                satu disiplin.
              </h2>
            </div>
          </div>

          <div
            className="grid grid-cols-1"
            style={{ gap: '1px', background: 'rgba(26,24,20,0.12)' }}
          >
            {MODULES.map((m, i) => (
              <ModuleRow key={m.title} m={m} reversed={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── IDENTITAS BETAWI (Ondel-ondel band) ───────────────── */}
      <section id="identitas" className="relative" style={{ background: PAPER }}>
        {/* Subtle batik-inspired top motif */}
        <div className="absolute left-0 right-0 top-0 h-8 flex overflow-hidden opacity-[0.18]" aria-hidden>
          {Array.from({ length: 30 }).map((_, i) => (
            <svg key={i} viewBox="0 0 40 32" className="h-full flex-shrink-0" preserveAspectRatio="none" style={{ width: '3.34%' }}>
              <path d="M 0 32 L 20 4 L 40 32 Z" fill="none" stroke={INK} strokeWidth="0.8" />
              <circle cx="20" cy="20" r="2" fill={i % 3 === 0 ? RED : INK} />
            </svg>
          ))}
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32 pt-28 lg:pt-36">
          <div className="grid grid-cols-12 gap-6 mb-16 lg:mb-20">
            <div className="col-span-12 lg:col-span-9 lg:col-start-2">
              <div
                className="text-[11px] tracking-[0.32em] uppercase mb-6 flex items-center gap-3"
                style={{ color: RED }}
              >
                <span className="h-px w-10" style={{ background: RED }} />
                Identitas — IV
              </div>
              <h2
                className="font-light tracking-[-0.022em] leading-[1.05]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.25rem, 4.2vw, 4rem)',
                }}
              >
                Berakar pada <em className="italic" style={{ color: RED }}>Betawi.</em>
                <br />
                Beroperasi di seluruh Jakarta.
              </h2>
            </div>
          </div>

          {/* Ondel-ondel pair */}
          <div className="grid grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="col-span-6 lg:col-span-3 lg:col-start-2 flex justify-center lg:justify-start">
              <OndelPria />
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-6 order-last lg:order-none lg:px-4">
              <div className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-4">
                Kanjeng Ondel
              </div>
              <p
                className="leading-[1.2] tracking-[-0.01em] font-light"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.25rem, 2vw, 1.875rem)',
                }}
              >
                Sebagaimana <em className="italic">Ondel-ondel</em> mengiringi
                peristiwa penting masyarakat Betawi sejak masa Batavia,
                Smart Balai Kota mengiringi setiap dokumen, agenda, dan
                keputusan pimpinan daerah.
              </p>
              <div
                className="mt-8 inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase"
                style={{ color: RED }}
              >
                <span className="h-px w-8" style={{ background: RED }} />
                Warisan yang Mengiringi
              </div>
              <p className="mt-5 text-sm opacity-65 leading-relaxed max-w-md">
                Di Sekretariat Daerah Provinsi DKI Jakarta, tradisi pelayanan
                publik berdiri sejajar dengan disiplin operasional modern —
                satu kerangka, dua keturunan.
              </p>
            </div>

            <div className="col-span-6 lg:col-span-3 lg:col-start-11 flex justify-center lg:justify-end">
              <OndelPerempuan />
            </div>
          </div>

          {/* Caption */}
          <div
            className="mt-16 lg:mt-20 max-w-3xl mx-auto text-center text-[10px] tracking-[0.3em] uppercase opacity-50"
          >
            Ondel-ondel · Lambang persaudaraan Betawi · Diakui sebagai warisan budaya tak benda Indonesia
          </div>
        </div>
      </section>

      {/* ── PRINSIP (manifesto on paper-cream) ─────────────────── */}
      <section id="prinsip" className="relative" style={{ background: CREAM }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div
            className="text-[11px] tracking-[0.32em] uppercase mb-14 flex items-center gap-3"
            style={{ color: RED }}
          >
            <span className="h-px w-10" style={{ background: RED }} />
            Prinsip Kerja — V
          </div>
          <div className="space-y-16 lg:space-y-24 max-w-4xl">
            {PRINSIP.map((p) => (
              <article
                key={p.no}
                className="grid grid-cols-12 gap-6 items-start"
              >
                <div
                  className="col-span-2 lg:col-span-1 font-light opacity-30 leading-none"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                  }}
                >
                  {p.no}
                </div>
                <div className="col-span-10 lg:col-span-11">
                  <h3
                    className="font-normal leading-[1.15] tracking-[-0.015em]"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.5rem, 2.8vw, 2.5rem)',
                    }}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-5 text-base lg:text-lg opacity-70 max-w-2xl leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA (Jakarta red) ─────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: RED, color: CREAM }}
      >
        {/* Decorative oversized M */}
        <div
          aria-hidden
          className="absolute -right-8 -bottom-24 opacity-[0.07] pointer-events-none select-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '32rem',
            lineHeight: 0.7,
            fontStyle: 'italic',
          }}
        >
          M
        </div>
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-28 grid grid-cols-12 gap-6 items-center">
          <div className="col-span-12 lg:col-span-7">
            <div className="text-[11px] tracking-[0.32em] uppercase mb-6 opacity-70">
              Akses Sistem — VI
            </div>
            <h2
              className="font-light tracking-[-0.022em] leading-[1.05]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
              }}
            >
              Masuk dengan kredensial
              <br />
              <em className="italic">organisasi Anda.</em>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
            <Link
              href="/login"
              className="group inline-flex items-center gap-3 px-8 py-5 text-[11px] uppercase tracking-[0.28em] font-semibold transition-all"
              style={{ background: CREAM, color: INK }}
            >
              Buka Halaman Masuk
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
            <div className="text-xs opacity-75 max-w-xs lg:text-right leading-relaxed">
              Akun didistribusikan oleh administrator Sekretariat Daerah.
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer className="relative" style={{ background: INK, color: CREAM }}>
        {/* Checker border echoing flag motif */}
        <div className="h-2 flex" aria-hidden>
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="flex-1"
              style={{ background: i % 2 === 0 ? RED : CREAM }}
            />
          ))}
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-6">
              <div className="flex items-center gap-4 mb-6">
                <Seal inverted />
                <div>
                  <div className="text-[10px] tracking-[0.28em] uppercase opacity-55">
                    Diterbitkan oleh
                  </div>
                  <div
                    className="font-semibold text-sm"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Sekretariat Daerah Provinsi DKI Jakarta
                  </div>
                </div>
              </div>
              <p className="text-sm opacity-65 max-w-md leading-relaxed">
                Smart Balai Kota dibangun sebagai infrastruktur operasional
                pimpinan daerah dengan standar keamanan, audit, dan
                ketersediaan tingkat pemerintahan.
              </p>
            </div>

            <div className="col-span-6 lg:col-span-2">
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-5">
                Navigasi
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#modul" className="opacity-75 hover:opacity-100">
                    Modul
                  </a>
                </li>
                <li>
                  <a href="#prinsip" className="opacity-75 hover:opacity-100">
                    Prinsip
                  </a>
                </li>
                <li>
                  <Link href="/login" className="opacity-75 hover:opacity-100">
                    Masuk
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-6 lg:col-span-2">
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-5">
                Sumber
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="http://localhost:3001/api/docs"
                    target="_blank"
                    rel="noopener"
                    className="opacity-75 hover:opacity-100"
                  >
                    API Docs
                  </a>
                </li>
                <li>
                  <a
                    href="http://localhost:3001/health"
                    target="_blank"
                    rel="noopener"
                    className="opacity-75 hover:opacity-100"
                  >
                    Status
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-12 lg:col-span-2">
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-5">
                Edisi
              </div>
              <div
                className="text-2xl font-light"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                MMXXVI
              </div>
              <div className="text-xs opacity-60">Edisi I</div>
            </div>
          </div>

          <div
            className="mt-16 pt-8 border-t flex flex-wrap items-center justify-between gap-3 text-xs opacity-55"
            style={{ borderColor: 'rgba(250,246,238,0.12)' }}
          >
            <div>
              © {new Date().getFullYear()} Pemerintah Provinsi DKI Jakarta. Hak
              cipta dilindungi.
            </div>
            <div>Dibangun untuk Sekretariat Daerah.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   Sub-components & illustrations
   ══════════════════════════════════════════════════════════ */

function ModuleRow({
  m,
  reversed,
}: {
  m: (typeof MODULES)[number];
  reversed: boolean;
}) {
  const Icon = m.icon;
  return (
    <article
      className="group relative grid grid-cols-12 gap-4 lg:gap-6 py-10 lg:py-14 px-2 lg:px-8 items-start transition-colors"
      style={{ background: CREAM }}
    >
      {/* Roman numeral */}
      <div
        className={`col-span-2 lg:col-span-1 font-light opacity-25 leading-none transition-opacity group-hover:opacity-60 ${
          reversed ? 'lg:col-start-12 lg:text-right' : ''
        }`}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.25rem, 4.5vw, 4.5rem)',
        }}
      >
        {m.roman}
      </div>

      {/* Title + body */}
      <div
        className={`col-span-10 lg:col-span-7 ${
          reversed ? 'lg:col-start-4' : 'lg:col-start-2'
        }`}
      >
        <div className="text-[10px] tracking-[0.32em] uppercase opacity-50 mb-3">
          {m.indo}
        </div>
        <h3
          className="font-normal leading-[1.15] tracking-[-0.01em] mb-5 transition-colors"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 2.6vw, 2.5rem)',
          }}
        >
          {m.title}
        </h3>
        <p className="text-base opacity-70 max-w-xl leading-relaxed">
          {m.desc}
        </p>
      </div>

      {/* Icon block */}
      <div
        className={`col-span-12 lg:col-span-3 flex justify-end items-start mt-4 lg:mt-0 ${
          reversed
            ? 'lg:col-start-1 lg:order-first lg:justify-start'
            : ''
        }`}
      >
        <div
          className="h-16 w-16 lg:h-20 lg:w-20 flex items-center justify-center transition-all group-hover:scale-[1.06]"
          style={{ background: INK, color: CREAM }}
        >
          <Icon className="h-7 w-7 lg:h-8 lg:w-8" strokeWidth={1.5} />
        </div>
      </div>

      {/* Hover bar — bottom accent */}
      <div
        className="absolute left-0 bottom-0 h-px w-0 transition-all duration-500 group-hover:w-full"
        style={{ background: RED }}
      />
    </article>
  );
}

/**
 * Pemprov DKI-inspired seal — concentric rings around a red disc with a
 * stylized Monas at center.
 */
function Seal({ inverted = false }: { inverted?: boolean }) {
  const fg = inverted ? CREAM : INK;
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-11 h-11 shrink-0"
      aria-label="Lambang Sekretariat Daerah Pemprov DKI Jakarta"
    >
      <circle cx="32" cy="32" r="30" fill="none" stroke={fg} strokeWidth="1" />
      <circle cx="32" cy="32" r="26.5" fill="none" stroke={fg} strokeWidth="0.4" />
      <circle cx="32" cy="32" r="22" fill={RED} />

      {/* Inner Monas */}
      <g fill={CREAM}>
        {/* Base steps */}
        <rect x="23" y="46" width="18" height="1.6" />
        <rect x="25" y="44" width="14" height="1.6" />
        <rect x="27" y="42" width="10" height="1.6" />
        {/* Shaft */}
        <polygon points="30,42 34,42 33.2,23 30.8,23" />
        {/* Cup */}
        <rect x="29" y="21.5" width="6" height="1.5" />
        {/* Flame */}
        <path d="M 32 21 C 28 18 28.5 14 31 12.5 C 30 10.5 32 9 32 9 C 32 9 34 10.5 33 12.5 C 35.5 14 36 18 32 21 Z" />
      </g>

      {/* Six anchor dots */}
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const r = 25;
        return (
          <circle
            key={deg}
            cx={32 + r * Math.cos((deg * Math.PI) / 180)}
            cy={32 + r * Math.sin((deg * Math.PI) / 180)}
            r="0.8"
            fill={fg}
          />
        );
      })}
    </svg>
  );
}

/**
 * Stylized Monas (National Monument) — Indonesia's most recognizable landmark
 * located in Central Jakarta. Stepped base (pelataran), tall obelisk shaft,
 * cup (cawan), and the gold-leaf flame (lidah api) at the top.
 */
function Monas() {
  return (
    <svg
      viewBox="0 0 200 540"
      className="w-full max-w-[240px] h-auto"
      aria-label="Monumen Nasional"
    >
      <defs>
        <linearGradient id="shaft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={INK} />
          <stop offset="48%" stopColor="#322E29" />
          <stop offset="100%" stopColor={INK} />
        </linearGradient>
        <linearGradient id="flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD66B" />
          <stop offset="55%" stopColor="#E89B2C" />
          <stop offset="100%" stopColor={RED} />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="100" cy="528" rx="92" ry="4" fill={INK} opacity="0.12" />

      {/* Stepped base (Pelataran) */}
      <polygon points="8,525 192,525 178,500 22,500" fill={INK} opacity="0.88" />
      <polygon points="22,500 178,500 165,476 35,476" fill={INK} opacity="0.92" />
      <polygon points="35,476 165,476 153,452 47,452" fill={INK} opacity="0.96" />
      <polygon points="47,452 153,452 143,432 57,432" fill={INK} />

      {/* Obelisk shaft (Lidah Api) */}
      <polygon
        points="83,432 117,432 113,118 87,118"
        fill="url(#shaft)"
      />
      {/* shaft highlight */}
      <polygon
        points="89,432 91,118 87,118 87,432"
        fill={CREAM}
        opacity="0.05"
      />
      {/* shaft shade */}
      <polygon
        points="113,432 113,118 109,118 110,432"
        fill={INK}
        opacity="0.3"
      />

      {/* Cawan (cup) */}
      <path d="M 73 118 L 127 118 L 121 102 L 79 102 Z" fill={INK} />
      <path d="M 79 102 L 121 102 L 116 90 L 84 90 Z" fill="#3A332D" />
      <rect x="81" y="88" width="38" height="3" fill={INK} />

      {/* Flame (Lidah Api) */}
      <path
        d="M 100 88
           C 82 76 76 58 86 46
           C 80 32 92 22 100 24
           C 108 22 120 32 114 46
           C 124 58 118 76 100 88 Z"
        fill="url(#flame)"
      />
      {/* Inner flame highlight */}
      <path
        d="M 100 80
           C 90 72 88 58 95 50
           C 92 42 100 36 100 36
           C 100 36 108 42 105 50
           C 112 58 110 72 100 80 Z"
        fill={CREAM}
        opacity="0.35"
      />
      {/* Tiny flicker */}
      <circle cx="100" cy="40" r="2" fill={CREAM} opacity="0.6" />

      {/* Subtle horizon marks beside base */}
      <line x1="0" y1="525" x2="6" y2="525" stroke={INK} strokeWidth="0.5" opacity="0.3" />
      <line x1="194" y1="525" x2="200" y2="525" stroke={INK} strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}

/**
 * Jakarta skyline silhouette — simplified architectural rhythm with Monas
 * standing taller at center, plus BNI 46 sphere, Wisma 46 curved top,
 * antennas, and a stepped tower.
 */
function Skyline() {
  return (
    <div
      className="relative h-28 lg:h-36 -mb-px overflow-hidden border-t"
      style={{ borderColor: 'rgba(26,24,20,0.08)' }}
    >
      <svg
        viewBox="0 0 1400 220"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <g fill={INK} opacity="0.09">
          <rect x="0" y="130" width="42" height="90" />
          <rect x="52" y="105" width="36" height="115" />
          <rect x="100" y="80" width="50" height="140" />
          {/* pointed top */}
          <path d="M 158 220 L 158 92 L 178 70 L 198 92 L 198 220 Z" />
          <rect x="212" y="115" width="40" height="105" />
          <rect x="262" y="72" width="56" height="148" />
          {/* antenna */}
          <rect x="287" y="40" width="2.5" height="32" />
          <rect x="328" y="92" width="46" height="128" />
          <rect x="384" y="122" width="32" height="98" />

          {/* Wisma 46 — curved top */}
          <path d="M 426 220 L 426 60 Q 446 32 466 60 L 466 220 Z" />

          <rect x="478" y="100" width="36" height="120" />
          <rect x="522" y="86" width="50" height="134" />
          <rect x="582" y="118" width="40" height="102" />

          {/* Mid-skyline punctuation */}
          <rect x="628" y="105" width="38" height="115" />
          <rect x="670" y="125" width="28" height="95" />

          {/* MONAS — visual anchor at center */}
          <polygon points="722,220 722,32 726,18 738,18 742,32 742,220" />
          <path d="M 732 18 C 726 13 725 6 729 1 L 735 1 C 739 6 738 13 732 18 Z" />

          <rect x="762" y="85" width="48" height="135" />
          <rect x="818" y="110" width="40" height="110" />

          {/* BNI 46 with sphere on top */}
          <rect x="868" y="60" width="48" height="160" />
          <circle cx="892" cy="55" r="11" />

          <rect x="928" y="118" width="36" height="102" />
          <rect x="972" y="92" width="50" height="128" />
          <rect x="1000" y="60" width="2.5" height="32" />
          <rect x="1032" y="112" width="42" height="108" />

          {/* Stepped tower */}
          <polygon points="1086,220 1086,98 1108,98 1108,80 1132,80 1132,62 1156,62 1156,220" />

          <rect x="1170" y="105" width="40" height="115" />
          <rect x="1220" y="82" width="52" height="138" />
          <rect x="1280" y="120" width="36" height="100" />
          <rect x="1322" y="98" width="46" height="122" />
          <rect x="1376" y="130" width="24" height="90" />
        </g>
        <line
          x1="0"
          y1="220"
          x2="1400"
          y2="220"
          stroke={INK}
          strokeWidth="0.5"
          opacity="0.18"
        />
      </svg>
    </div>
  );
}

/**
 * Ondel-ondel pria (laki) — Betawi puppet, ~2.5m in tradition.
 * Stylized editorial illustration. Trademarks: red ferocious face,
 * thick black eyebrows + mustache, kembang kelapa crown radiating
 * petals, batik-patterned robe.
 */
function OndelPria() {
  return (
    <svg
      viewBox="0 0 200 420"
      className="w-full max-w-[200px] h-auto"
      aria-label="Ondel-ondel laki"
    >
      <defs>
        <radialGradient id="face-pria" cx="0.5" cy="0.4">
          <stop offset="0%" stopColor="#D81F36" />
          <stop offset="100%" stopColor="#8C1020" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="100" cy="412" rx="68" ry="4" fill={INK} opacity="0.12" />

      {/* ── BODY (jubah / robe) ── */}
      <path
        d="M 50 200 L 150 200 L 158 405 L 42 405 Z"
        fill={INK}
      />
      {/* Robe ornament — diamonds */}
      <g fill={RED} opacity="0.85">
        <path d="M 100 230 L 108 240 L 100 250 L 92 240 Z" />
        <path d="M 100 270 L 108 280 L 100 290 L 92 280 Z" />
        <path d="M 100 310 L 108 320 L 100 330 L 92 320 Z" />
        <path d="M 100 350 L 108 360 L 100 370 L 92 360 Z" />
      </g>
      {/* Cream dots between */}
      <g fill={CREAM} opacity="0.7">
        <circle cx="100" cy="220" r="2" />
        <circle cx="100" cy="260" r="2" />
        <circle cx="100" cy="300" r="2" />
        <circle cx="100" cy="340" r="2" />
        <circle cx="100" cy="380" r="2" />
      </g>
      {/* Sash diagonal */}
      <path
        d="M 50 200 L 150 200 L 152 215 L 48 215 Z"
        fill="#C49A4A"
      />

      {/* Arms (kayu) */}
      <rect x="32" y="205" width="12" height="78" fill="#5C3A20" rx="2" />
      <rect x="156" y="205" width="12" height="78" fill="#5C3A20" rx="2" />
      {/* Hands */}
      <circle cx="38" cy="288" r="7" fill="#5C3A20" />
      <circle cx="162" cy="288" r="7" fill="#5C3A20" />

      {/* ── HEAD (large round face) ── */}
      <circle cx="100" cy="125" r="65" fill="url(#face-pria)" />
      {/* Neck shadow */}
      <rect x="86" y="180" width="28" height="22" fill="#6E0E18" />

      {/* Eyebrows — thick slanted (galak) */}
      <path d="M 60 105 L 90 100 L 88 113 L 62 116 Z" fill={INK} />
      <path d="M 110 100 L 140 105 L 138 116 L 112 113 Z" fill={INK} />

      {/* Eyes — bulging white with black pupils */}
      <circle cx="75" cy="125" r="9" fill={CREAM} />
      <circle cx="125" cy="125" r="9" fill={CREAM} />
      <circle cx="75" cy="126" r="4.5" fill={INK} />
      <circle cx="125" cy="126" r="4.5" fill={INK} />
      {/* Eye highlight */}
      <circle cx="73" cy="124" r="1.5" fill={CREAM} />
      <circle cx="123" cy="124" r="1.5" fill={CREAM} />

      {/* Nose */}
      <path d="M 100 130 Q 95 142 100 150 Q 105 142 100 130 Z" fill="#6E0E18" />

      {/* Mustache — thick curled */}
      <path
        d="M 78 158 Q 70 152 65 158 Q 70 162 75 161
           L 100 162
           L 125 161 Q 130 162 135 158 Q 130 152 122 158
           Q 110 165 100 163 Q 90 165 78 158 Z"
        fill={INK}
      />

      {/* Mouth — red with teeth */}
      <path d="M 80 172 Q 100 188 120 172 Q 100 182 80 172 Z" fill={RED} />
      <g fill={CREAM}>
        <rect x="86" y="173" width="3" height="4" />
        <rect x="92" y="174" width="3" height="5" />
        <rect x="98" y="174" width="4" height="5" />
        <rect x="105" y="174" width="3" height="5" />
        <rect x="111" y="173" width="3" height="4" />
      </g>

      {/* ── KEMBANG KELAPA (crown of radiating petals) ── */}
      <g transform="translate(100, 75)">
        {/* Crown base — semicircle band */}
        <path
          d="M -55 0 A 55 55 0 0 1 55 0 Z"
          fill={INK}
        />
        <path
          d="M -50 -3 A 50 50 0 0 1 50 -3"
          fill="none"
          stroke="#C49A4A"
          strokeWidth="2"
        />

        {/* Radiating petals (rumbai) */}
        {Array.from({ length: 13 }).map((_, i) => {
          const angle = -90 + (i - 6) * 14;
          const isAlt = i % 2 === 0;
          return (
            <g key={i} transform={`rotate(${angle})`}>
              {/* Petal */}
              <ellipse
                cx="0"
                cy="-48"
                rx="3.5"
                ry="22"
                fill={isAlt ? RED : CREAM}
                opacity={isAlt ? 1 : 0.92}
              />
              {/* Tip ornament */}
              <circle
                cx="0"
                cy="-68"
                r="2.8"
                fill={isAlt ? CREAM : RED}
              />
            </g>
          );
        })}
        {/* Center bun */}
        <circle cx="0" cy="0" r="8" fill="#C49A4A" />
        <circle cx="0" cy="0" r="4" fill={RED} />
      </g>
    </svg>
  );
}

/**
 * Ondel-ondel perempuan — the female counterpart. Trademarks: ivory
 * powdered face, rosy cheeks, delicate features, pink kebaya, kembang
 * kelapa crown in lighter palette.
 */
function OndelPerempuan() {
  return (
    <svg
      viewBox="0 0 200 420"
      className="w-full max-w-[200px] h-auto"
      aria-label="Ondel-ondel perempuan"
    >
      <defs>
        <radialGradient id="face-perempuan" cx="0.5" cy="0.45">
          <stop offset="0%" stopColor="#FBF2DF" />
          <stop offset="100%" stopColor="#E8D5B0" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="100" cy="412" rx="68" ry="4" fill={INK} opacity="0.12" />

      {/* ── BODY (kebaya pink) ── */}
      <path
        d="M 50 200 L 150 200 L 158 405 L 42 405 Z"
        fill={RED}
      />
      {/* Body ornament — floral dots */}
      <g fill={CREAM} opacity="0.85">
        <circle cx="100" cy="230" r="3" />
        <circle cx="80" cy="245" r="2" />
        <circle cx="120" cy="245" r="2" />
        <circle cx="100" cy="265" r="3" />
        <circle cx="75" cy="280" r="2" />
        <circle cx="125" cy="280" r="2" />
        <circle cx="100" cy="300" r="3" />
        <circle cx="80" cy="315" r="2" />
        <circle cx="120" cy="315" r="2" />
        <circle cx="100" cy="335" r="3" />
        <circle cx="75" cy="350" r="2" />
        <circle cx="125" cy="350" r="2" />
        <circle cx="100" cy="370" r="3" />
      </g>
      {/* Selendang (shawl) */}
      <path
        d="M 50 200 L 150 200 L 152 218 L 48 218 Z"
        fill={INK}
      />
      <g fill="#C49A4A" opacity="0.8">
        <circle cx="68" cy="209" r="2" />
        <circle cx="84" cy="209" r="2" />
        <circle cx="100" cy="209" r="2" />
        <circle cx="116" cy="209" r="2" />
        <circle cx="132" cy="209" r="2" />
      </g>

      {/* Arms */}
      <rect x="32" y="205" width="12" height="78" fill="#5C3A20" rx="2" />
      <rect x="156" y="205" width="12" height="78" fill="#5C3A20" rx="2" />
      <circle cx="38" cy="288" r="7" fill="#5C3A20" />
      <circle cx="162" cy="288" r="7" fill="#5C3A20" />

      {/* ── HEAD ── */}
      <circle cx="100" cy="125" r="65" fill="url(#face-perempuan)" />
      {/* Neck */}
      <rect x="86" y="180" width="28" height="22" fill="#D9C195" />

      {/* Eyebrows — thin arched */}
      <path
        d="M 62 108 Q 75 100 88 109"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 112 109 Q 125 100 138 108"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Eyes — almond with eyeliner */}
      <ellipse cx="75" cy="125" r="9" ry="7" fill={CREAM} />
      <ellipse cx="125" cy="125" rx="9" ry="7" fill={CREAM} />
      <circle cx="75" cy="125" r="4.5" fill={INK} />
      <circle cx="125" cy="125" r="4.5" fill={INK} />
      <circle cx="73" cy="124" r="1.5" fill={CREAM} />
      <circle cx="123" cy="124" r="1.5" fill={CREAM} />
      {/* Bottom lash hint */}
      <path d="M 66 130 Q 75 134 84 130" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 116 130 Q 125 134 134 130" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />

      {/* Cheeks — rouge */}
      <circle cx="62" cy="148" r="9" fill={RED} opacity="0.45" />
      <circle cx="138" cy="148" r="9" fill={RED} opacity="0.45" />

      {/* Nose — delicate */}
      <path
        d="M 100 132 Q 97 145 100 152"
        fill="none"
        stroke="#B89970"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Mouth — red lipstick */}
      <path d="M 88 170 Q 100 178 112 170 Q 100 173 88 170 Z" fill={RED} />
      <path
        d="M 90 169 Q 100 165 110 169"
        fill="none"
        stroke={RED}
        strokeWidth="1.2"
      />

      {/* Beauty mark */}
      <circle cx="118" cy="160" r="1.4" fill={INK} />

      {/* ── KEMBANG KELAPA (lighter palette) ── */}
      <g transform="translate(100, 75)">
        {/* Crown base */}
        <path
          d="M -55 0 A 55 55 0 0 1 55 0 Z"
          fill={INK}
        />
        <path
          d="M -50 -3 A 50 50 0 0 1 50 -3"
          fill="none"
          stroke="#C49A4A"
          strokeWidth="2"
        />

        {/* Radiating petals (rumbai) — cream-forward */}
        {Array.from({ length: 13 }).map((_, i) => {
          const angle = -90 + (i - 6) * 14;
          const isAlt = i % 2 === 0;
          return (
            <g key={i} transform={`rotate(${angle})`}>
              <ellipse
                cx="0"
                cy="-48"
                rx="3.5"
                ry="22"
                fill={isAlt ? CREAM : RED}
                opacity={isAlt ? 0.96 : 0.85}
              />
              <circle
                cx="0"
                cy="-68"
                r="2.8"
                fill={isAlt ? RED : '#C49A4A'}
              />
            </g>
          );
        })}
        {/* Center floral ornament */}
        <circle cx="0" cy="0" r="8" fill="#C49A4A" />
        <g fill={CREAM}>
          <circle cx="0" cy="-3" r="1.5" />
          <circle cx="-3" cy="2" r="1.5" />
          <circle cx="3" cy="2" r="1.5" />
        </g>
      </g>
    </svg>
  );
}

/** Subtle paper-grain noise overlay. */
function Grain() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none z-[60] mix-blend-multiply opacity-[0.045]"
      style={{
        backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`,
      }}
    />
  );
}
