/// <reference types="vitest" />
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuratTimeline } from './surat-timeline';

describe('SuratTimeline', () => {
  it('renders all five stages', () => {
    render(<SuratTimeline currentStatus="DIDISPOSISI" events={[]} />);
    for (const label of ['Diterima', 'Verifikasi', 'Disposisi', 'Proses', 'Selesai']) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it('shows empty-state message when no events', () => {
    render(<SuratTimeline currentStatus="DITERIMA" events={[]} />);
    expect(screen.getByText(/Belum ada riwayat/)).toBeInTheDocument();
  });
});
