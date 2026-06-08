// ============================================================
// Shared enums + DTO interfaces consumed by both api and web.
// Keep this file free of runtime dependencies on Nest/Next/Prisma.
// ============================================================

export type ID = string;

// ---------- Auth / RBAC ----------
export const ROLE_KEYS = [
  'SUPER_ADMIN',
  'ADMIN_SETDA',
  'OPERATOR_PIMPINAN',
  'PROTOKOL',
  'PEMINJAM_RUANGAN',
  'PIMPINAN',
] as const;
export type RoleKey = (typeof ROLE_KEYS)[number];

export interface SessionUser {
  id: ID;
  nama: string;
  email: string;
  roles: RoleKey[];
  permissions: string[];
}

// ---------- Surat ----------
export const SURAT_STATUS = [
  'DITERIMA',
  'DIVERIFIKASI',
  'DIDISPOSISI',
  'DIPROSES',
  'SELESAI',
  'ARSIP',
] as const;
export type SuratStatus = (typeof SURAT_STATUS)[number];

export const SURAT_PRIORITAS = ['LOW', 'NORMAL', 'HIGH', 'URGENT'] as const;
export type SuratPrioritas = (typeof SURAT_PRIORITAS)[number];

export const PIMPINAN_TARGET = ['GUBERNUR', 'WAGUB', 'SEKDA'] as const;
export type PimpinanTarget = (typeof PIMPINAN_TARGET)[number];

export const KLASIFIKASI_SURAT = [
  'BIASA',
  'PENTING',
  'RAHASIA',
  'SANGAT_RAHASIA',
] as const;
export type KlasifikasiSurat = (typeof KLASIFIKASI_SURAT)[number];

export const DISPOSISI_STATUS = ['PENDING', 'ON_PROGRESS', 'SELESAI'] as const;
export type DisposisiStatus = (typeof DISPOSISI_STATUS)[number];

// ---------- Reservasi ----------
export const RESERVASI_STATUS = [
  'DRAFT',
  'MENUNGGU_PERSETUJUAN',
  'DISETUJUI',
  'DITOLAK',
  'SELESAI',
] as const;
export type ReservasiStatus = (typeof RESERVASI_STATUS)[number];

export const FASILITAS_KEYS = ['LCD', 'SOUND', 'VICON', 'AC', 'INTERNET'] as const;
export type FasilitasKey = (typeof FASILITAS_KEYS)[number];

// ---------- Protokol ----------
export const JENIS_VVIP = [
  'GUBERNUR',
  'WAGUB',
  'SEKDA',
  'MENTERI',
  'PRESIDEN',
  'DELEGASI_ASING',
] as const;
export type JenisVVIP = (typeof JENIS_VVIP)[number];

export const TIM_PROTOKOL_TIPE = [
  'PENGAMANAN',
  'DOKUMENTASI',
  'TRANSPORTASI',
  'KESEHATAN',
] as const;
export type TimProtokolTipe = (typeof TIM_PROTOKOL_TIPE)[number];

export const CHECKLIST_FASE = ['PRE', 'DURING', 'POST'] as const;
export type ChecklistFase = (typeof CHECKLIST_FASE)[number];

export const KEGIATAN_STATUS = [
  'DIRENCANAKAN',
  'BERLANGSUNG',
  'SELESAI',
  'DIBATALKAN',
] as const;
export type KegiatanStatus = (typeof KEGIATAN_STATUS)[number];

// ---------- Agenda ----------
export const AGENDA_STATUS = [
  'DRAFT',
  'MENUNGGU_KONFIRMASI',
  'DISETUJUI',
  'BERLANGSUNG',
  'SELESAI',
  'DIBATALKAN',
] as const;
export type AgendaStatus = (typeof AGENDA_STATUS)[number];

export const REMINDER_CHANNEL = ['EMAIL', 'WA', 'PUSH'] as const;
export type ReminderChannel = (typeof REMINDER_CHANNEL)[number];

export const EXTERNAL_CALENDAR_PROVIDER = ['GOOGLE', 'OUTLOOK'] as const;
export type ExternalCalendarProvider = (typeof EXTERNAL_CALENDAR_PROVIDER)[number];

// ---------- Notifications ----------
export interface NotificationPayload {
  id: ID;
  type: string;
  title: string;
  body: string;
  link?: string;
  createdAt: string;
}

// ---------- API envelope ----------
export interface ApiError {
  statusCode: number;
  message: string | string[];
  error?: string;
}

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
