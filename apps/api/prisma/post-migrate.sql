-- Run after `prisma migrate deploy/dev` to add constraints Prisma cannot model.
-- Idempotent — safe to run multiple times.

-- 1. Reservasi conflict detection. Uses tsrange because Prisma maps DateTime to
--    `timestamp(3) without time zone` (tstzrange would require IMMUTABLE input).
ALTER TABLE "Reservasi" DROP CONSTRAINT IF EXISTS reservasi_no_overlap;
ALTER TABLE "Reservasi"
  ADD CONSTRAINT reservasi_no_overlap
  EXCLUDE USING gist (
    "ruanganId" WITH =,
    tsrange("jamMulai", "jamSelesai", '[)') WITH &&
  )
  WHERE (status IN ('MENUNGGU_PERSETUJUAN', 'DISETUJUI'));

-- 2. Trigram indexes for global search
CREATE INDEX IF NOT EXISTS surat_perihal_trgm     ON "Surat"            USING gin (perihal gin_trgm_ops);
CREATE INDEX IF NOT EXISTS surat_pengirim_trgm    ON "Surat"            USING gin (pengirim gin_trgm_ops);
CREATE INDEX IF NOT EXISTS agenda_judul_trgm      ON "Agenda"           USING gin (judul gin_trgm_ops);
CREATE INDEX IF NOT EXISTS ruangan_nama_trgm      ON "Ruangan"          USING gin (nama gin_trgm_ops);
CREATE INDEX IF NOT EXISTS kegiatan_nama_trgm     ON "KegiatanProtokol" USING gin (nama gin_trgm_ops);
