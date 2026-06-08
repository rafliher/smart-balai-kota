import { PrismaClient, SuratStatus, ReservasiStatus } from '@prisma/client';
import * as argon2 from 'argon2';
import * as fs from 'node:fs';
import * as path from 'node:path';

const prisma = new PrismaClient();

const ROLES = [
  { key: 'SUPER_ADMIN', label: 'Super Admin' },
  { key: 'ADMIN_SETDA', label: 'Admin Setda' },
  { key: 'OPERATOR_PIMPINAN', label: 'Operator Pimpinan' },
  { key: 'PROTOKOL', label: 'Protokol' },
  { key: 'PEMINJAM_RUANGAN', label: 'Peminjam Ruangan' },
  { key: 'PIMPINAN', label: 'Pimpinan' },
];

const PERMISSIONS = [
  'surat.create','surat.update','surat.delete','surat.transition','surat.view',
  'disposisi.create','disposisi.update',
  'ruangan.manage','reservasi.create','reservasi.approve',
  'kegiatan.manage','checklist.manage',
  'agenda.create','agenda.update','agenda.approve',
  'rbac.manage','users.manage','audit.view',
];

const ROLE_PERMS: Record<string, string[]> = {
  SUPER_ADMIN: PERMISSIONS,
  ADMIN_SETDA: PERMISSIONS.filter((p) => !['rbac.manage'].includes(p)),
  OPERATOR_PIMPINAN: [
    'surat.create','surat.update','surat.transition','surat.view',
    'disposisi.create','disposisi.update',
    'agenda.create','agenda.update',
  ],
  PROTOKOL: ['kegiatan.manage','checklist.manage','disposisi.update'],
  PEMINJAM_RUANGAN: ['reservasi.create'],
  PIMPINAN: ['surat.view','disposisi.create','disposisi.update','agenda.approve'],
};

async function ensureRoleAndPerms() {
  const permRows = await Promise.all(
    PERMISSIONS.map((key) =>
      prisma.permission.upsert({
        where: { key },
        update: {},
        create: { key, label: key },
      }),
    ),
  );
  const permIdByKey = new Map(permRows.map((p) => [p.key, p.id]));

  for (const role of ROLES) {
    const r = await prisma.role.upsert({
      where: { key: role.key },
      update: { label: role.label },
      create: role,
    });
    await prisma.rolePermission.deleteMany({ where: { roleId: r.id } });
    const keys = ROLE_PERMS[role.key] ?? [];
    await prisma.rolePermission.createMany({
      data: keys.map((k) => ({ roleId: r.id, permissionId: permIdByKey.get(k)! })),
      skipDuplicates: true,
    });
  }
}

async function ensureUsers() {
  const passwordHash = await argon2.hash('password123');
  const userSpecs = [
    { email: 'superadmin@balaikota.local', nama: 'Super Admin', jabatan: 'Administrator', roleKey: 'SUPER_ADMIN' },
    { email: 'adminsetda@balaikota.local', nama: 'Admin Setda', jabatan: 'Kepala Bagian Umum', roleKey: 'ADMIN_SETDA' },
    { email: 'operator@balaikota.local', nama: 'Operator Pimpinan', jabatan: 'Staf Sekretariat', roleKey: 'OPERATOR_PIMPINAN' },
    { email: 'protokol@balaikota.local', nama: 'Petugas Protokol', jabatan: 'Kepala Protokol', roleKey: 'PROTOKOL' },
    { email: 'peminjam@balaikota.local', nama: 'Peminjam Ruangan', jabatan: 'Staf Dinas X', roleKey: 'PEMINJAM_RUANGAN' },
    { email: 'gubernur@balaikota.local', nama: 'Gubernur', jabatan: 'Gubernur', roleKey: 'PIMPINAN' },
    { email: 'wagub@balaikota.local', nama: 'Wakil Gubernur', jabatan: 'Wakil Gubernur', roleKey: 'PIMPINAN' },
    { email: 'sekda@balaikota.local', nama: 'Sekretaris Daerah', jabatan: 'Sekda', roleKey: 'PIMPINAN' },
  ];

  const roles = await prisma.role.findMany();
  const roleIdByKey = new Map(roles.map((r) => [r.key, r.id]));

  for (const spec of userSpecs) {
    const u = await prisma.user.upsert({
      where: { email: spec.email },
      update: { nama: spec.nama, jabatan: spec.jabatan },
      create: {
        email: spec.email,
        nama: spec.nama,
        passwordHash,
        jabatan: spec.jabatan,
        instansi: 'Sekretariat Daerah Provinsi',
      },
    });
    await prisma.userRole.upsert({
      where: { userId_roleId: { userId: u.id, roleId: roleIdByKey.get(spec.roleKey)! } },
      update: {},
      create: { userId: u.id, roleId: roleIdByKey.get(spec.roleKey)! },
    });
  }
}

async function seedRuangan() {
  const adminSetda = await prisma.user.findUnique({ where: { email: 'adminsetda@balaikota.local' } });
  const rooms = [
    { nama: 'Ruang Rapat Utama', lokasi: 'Lt. 1 Balai Kota', kapasitas: 50, fasilitas: ['LCD','SOUND','AC','INTERNET'] as const },
    { nama: 'Ruang VIP', lokasi: 'Lt. 2 Balai Kota', kapasitas: 20, fasilitas: ['LCD','SOUND','VICON','AC','INTERNET'] as const },
    { nama: 'Ruang Sidang Paripurna', lokasi: 'Lt. 3 Balai Kota', kapasitas: 200, fasilitas: ['LCD','SOUND','AC'] as const },
    { nama: 'Ruang Auditorium', lokasi: 'Lt. 1 Sayap Timur', kapasitas: 300, fasilitas: ['LCD','SOUND','AC','INTERNET'] as const },
    { nama: 'Ruang Rapat Kecil 1', lokasi: 'Lt. 2 Balai Kota', kapasitas: 10, fasilitas: ['LCD','AC'] as const },
  ];
  for (const r of rooms) {
    const existing = await prisma.ruangan.findFirst({ where: { nama: r.nama } });
    if (existing) continue;
    await prisma.ruangan.create({
      data: {
        nama: r.nama,
        lokasi: r.lokasi,
        kapasitas: r.kapasitas,
        penanggungJawabId: adminSetda?.id,
        fasilitas: { create: r.fasilitas.map((f) => ({ fasilitas: f })) },
      },
    });
  }
}

async function seedSurat() {
  const operator = await prisma.user.findUnique({ where: { email: 'operator@balaikota.local' } });
  const gub = await prisma.user.findUnique({ where: { email: 'gubernur@balaikota.local' } });
  if (!operator || !gub) return;

  const samples = [
    { perihal: 'Undangan Rapat Koordinasi Pembangunan', pengirim: 'Bappeda', target: 'GUBERNUR', prioritas: 'HIGH', status: SuratStatus.DIDISPOSISI },
    { perihal: 'Permohonan Audiensi Asosiasi UMKM', pengirim: 'Asosiasi UMKM Prov', target: 'WAGUB', prioritas: 'NORMAL', status: SuratStatus.DIVERIFIKASI },
    { perihal: 'Laporan Realisasi Anggaran TW 1', pengirim: 'BPKAD', target: 'SEKDA', prioritas: 'NORMAL', status: SuratStatus.DIPROSES },
    { perihal: 'Pemberitahuan Kunjungan Menteri Dalam Negeri', pengirim: 'Kemendagri', target: 'GUBERNUR', prioritas: 'URGENT', status: SuratStatus.DITERIMA },
    { perihal: 'Surat Edaran Pelaksanaan HUT RI', pengirim: 'Setprov', target: 'SEKDA', prioritas: 'NORMAL', status: SuratStatus.SELESAI },
    { perihal: 'Permohonan Bantuan Operasional Desa', pengirim: 'Kepala Desa Sukamaju', target: 'GUBERNUR', prioritas: 'LOW', status: SuratStatus.DITERIMA },
  ];

  let i = 1;
  for (const s of samples) {
    const nomor = `001/SBK/${new Date().getFullYear()}/${String(i).padStart(3, '0')}`;
    const exists = await prisma.surat.findUnique({ where: { nomorSurat: nomor } });
    if (exists) { i++; continue; }
    const surat = await prisma.surat.create({
      data: {
        nomorSurat: nomor,
        tanggalSurat: new Date(Date.now() - i * 24 * 3600 * 1000),
        pengirim: s.pengirim,
        perihal: s.perihal,
        klasifikasi: 'BIASA',
        prioritas: s.prioritas as any,
        pimpinanTarget: s.target as any,
        status: s.status,
        createdById: operator.id,
      },
    });
    await prisma.suratTimelineEvent.create({
      data: { suratId: surat.id, eventType: 'CREATED', actorId: operator.id, note: 'Seeded' },
    });
    if (s.status === SuratStatus.DIDISPOSISI) {
      await prisma.disposisi.create({
        data: {
          suratId: surat.id,
          dariUserId: operator.id,
          kepadaUserId: gub.id,
          catatan: 'Mohon ditindaklanjuti',
          deadline: new Date(Date.now() + 7 * 24 * 3600 * 1000),
        },
      });
    }
    i++;
  }
}

async function seedAgenda() {
  const operator = await prisma.user.findUnique({ where: { email: 'operator@balaikota.local' } });
  const gub = await prisma.user.findUnique({ where: { email: 'gubernur@balaikota.local' } });
  if (!operator || !gub) return;

  const base = new Date();
  base.setHours(9, 0, 0, 0);
  const samples = [
    { judul: 'Rapat Koordinasi Mingguan', lokasi: 'Ruang Rapat Utama', pimpinan: 'GUBERNUR', offsetDays: 0 },
    { judul: 'Audiensi Asosiasi UMKM', lokasi: 'Ruang VIP', pimpinan: 'WAGUB', offsetDays: 1 },
    { judul: 'Apel Pagi Sekretariat', lokasi: 'Lapangan Balai Kota', pimpinan: 'SEKDA', offsetDays: 0 },
    { judul: 'Pertemuan dengan Kepala Daerah Kabupaten', lokasi: 'Ruang Sidang', pimpinan: 'GUBERNUR', offsetDays: 2 },
    { judul: 'Kunjungan ke Lokasi Bencana', lokasi: 'Kab. Sukamaju', pimpinan: 'GUBERNUR', offsetDays: 3 },
  ];

  for (const a of samples) {
    const start = new Date(base.getTime() + a.offsetDays * 24 * 3600 * 1000);
    const end = new Date(start.getTime() + 2 * 3600 * 1000);
    const exists = await prisma.agenda.findFirst({
      where: { judul: a.judul, pimpinan: a.pimpinan as any },
    });
    if (exists) continue;
    await prisma.agenda.create({
      data: {
        judul: a.judul,
        lokasi: a.lokasi,
        pimpinan: a.pimpinan as any,
        waktuMulai: start,
        waktuSelesai: end,
        picUserId: operator.id,
        peserta: { create: [{ userId: gub.id }] },
        reminders: {
          create: [
            { offsetMinutes: 24 * 60, channel: 'EMAIL' },
            { offsetMinutes: 30, channel: 'PUSH' },
          ],
        },
      },
    });
  }
}

async function seedKegiatan() {
  const protokol = await prisma.user.findUnique({ where: { email: 'protokol@balaikota.local' } });
  if (!protokol) return;

  const samples = [
    { nama: 'Penyambutan Menteri Dalam Negeri', jenisVVIP: 'MENTERI', lokasi: 'Bandara Internasional', offsetDays: 5 },
    { nama: 'Kunjungan Delegasi Asing', jenisVVIP: 'DELEGASI_ASING', lokasi: 'Balai Kota', offsetDays: 7 },
    { nama: 'Apel Gabungan Pengamanan HUT RI', jenisVVIP: 'GUBERNUR', lokasi: 'Lapangan Pemprov', offsetDays: 14 },
  ];

  let i = 1;
  for (const s of samples) {
    const tanggal = new Date(Date.now() + s.offsetDays * 24 * 3600 * 1000);
    const waktuMulai = new Date(tanggal); waktuMulai.setHours(8, 0, 0, 0);
    const waktuSelesai = new Date(tanggal); waktuSelesai.setHours(12, 0, 0, 0);
    const nomor = `VVIP/${new Date().getFullYear()}/${String(i).padStart(3, '0')}`;
    const exists = await prisma.kegiatanProtokol.findUnique({ where: { nomorKegiatan: nomor } });
    if (exists) { i++; continue; }
    const k = await prisma.kegiatanProtokol.create({
      data: {
        nomorKegiatan: nomor,
        nama: s.nama,
        jenisVVIP: s.jenisVVIP as any,
        lokasi: s.lokasi,
        tanggal,
        waktuMulai,
        waktuSelesai,
        penyelenggara: 'Sekretariat Daerah',
        picUserId: protokol.id,
      },
    });
    const items = [
      { fase: 'PRE' as const, label: 'Rundown tersedia', urutan: 1 },
      { fase: 'PRE' as const, label: 'Undangan tersedia', urutan: 2 },
      { fase: 'PRE' as const, label: 'Kendaraan siap', urutan: 3 },
      { fase: 'PRE' as const, label: 'Ruangan siap', urutan: 4 },
      { fase: 'DURING' as const, label: 'Kehadiran pimpinan', urutan: 1 },
      { fase: 'DURING' as const, label: 'Dokumentasi berjalan', urutan: 2 },
      { fase: 'DURING' as const, label: 'Pengamanan aktif', urutan: 3 },
      { fase: 'POST' as const, label: 'Berita acara', urutan: 1 },
      { fase: 'POST' as const, label: 'Dokumentasi final', urutan: 2 },
      { fase: 'POST' as const, label: 'Laporan kegiatan', urutan: 3 },
    ];
    await prisma.checklistItem.createMany({
      data: items.map((it) => ({ ...it, kegiatanId: k.id })),
    });
    i++;
  }
}

async function seedReservasi() {
  const peminjam = await prisma.user.findUnique({ where: { email: 'peminjam@balaikota.local' } });
  const ruangan = await prisma.ruangan.findMany({ take: 2 });
  if (!peminjam || ruangan.length === 0) return;

  for (let i = 0; i < ruangan.length; i++) {
    const r = ruangan[i]!;
    const start = new Date(Date.now() + (i + 2) * 24 * 3600 * 1000);
    start.setHours(10, 0, 0, 0);
    const end = new Date(start); end.setHours(12, 0, 0, 0);
    const exists = await prisma.reservasi.findFirst({
      where: { ruanganId: r.id, jamMulai: start },
    });
    if (exists) continue;
    await prisma.reservasi.create({
      data: {
        ruanganId: r.id,
        pemohonId: peminjam.id,
        instansi: 'Dinas Komunikasi & Informatika',
        agenda: 'Sosialisasi Layanan Publik Digital',
        tanggal: new Date(start.toISOString().slice(0, 10)),
        jamMulai: start,
        jamSelesai: end,
        jumlahPeserta: 20,
        status: i === 0 ? ReservasiStatus.DISETUJUI : ReservasiStatus.MENUNGGU_PERSETUJUAN,
      },
    });
  }
}

async function runPostMigrate() {
  const sqlPath = path.join(__dirname, 'post-migrate.sql');
  if (!fs.existsSync(sqlPath)) return;
  const sql = fs.readFileSync(sqlPath, 'utf-8');
  for (const statement of sql.split(/;\s*$/m).map((s) => s.trim()).filter(Boolean)) {
    try { await prisma.$executeRawUnsafe(statement); } catch (e) {
      console.warn('post-migrate stmt skipped:', (e as Error).message);
    }
  }
}

async function main() {
  console.log('▶ post-migrate (extensions + constraints)');
  await runPostMigrate();
  console.log('▶ roles + permissions');
  await ensureRoleAndPerms();
  console.log('▶ users');
  await ensureUsers();
  console.log('▶ ruangan');
  await seedRuangan();
  console.log('▶ surat');
  await seedSurat();
  console.log('▶ agenda');
  await seedAgenda();
  console.log('▶ kegiatan VVIP');
  await seedKegiatan();
  console.log('▶ reservasi');
  await seedReservasi();
  console.log('✓ seed selesai');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
