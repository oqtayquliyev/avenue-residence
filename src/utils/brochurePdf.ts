import { jsPDF } from 'jspdf';
import type { Lang, SiteContent } from '../types/cms';
import { AMENITIES_DATA } from '../data/defaults';

export function downloadAvenueBrochurePdf(lang: Lang, siteContent: SiteContent) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();

  // Page 1: Deep Obsidian Cover
  doc.setFillColor(8, 8, 8);
  doc.rect(0, 0, w, h, 'F');

  // Hairline Champagne Gold Frame
  doc.setDrawColor(201, 161, 91);
  doc.setLineWidth(0.35);
  doc.rect(14, 14, w - 28, h - 28);

  // Geometric AR Monogram Emblem
  doc.setDrawColor(201, 161, 91);
  doc.setLineWidth(0.9);
  const cx = w / 2;
  doc.line(cx - 10, 82, cx - 10, 56);
  doc.line(cx - 10, 56, cx - 2, 48);
  doc.line(cx - 2, 48, cx - 2, 82);
  doc.line(cx + 2, 82, cx + 2, 42);
  doc.line(cx + 2, 42, cx + 10, 48);
  doc.line(cx + 10, 48, cx + 10, 62);
  doc.line(cx + 2, 62, cx + 10, 62);
  doc.line(cx + 6, 62, cx + 15, 82);

  // Brand Title
  doc.setTextColor(201, 161, 91);
  doc.setFont('times', 'normal');
  doc.setFontSize(30);
  doc.text('A V E N U E', cx, 104, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(241, 233, 220);
  doc.text('R  E  S  I  D  E  N  C  E', cx, 114, { align: 'center' });

  doc.setDrawColor(201, 161, 91);
  doc.setLineWidth(0.25);
  doc.line(cx - 32, 122, cx + 32, 122);

  doc.setFont('times', 'italic');
  doc.setFontSize(14);
  doc.setTextColor(201, 161, 91);
  const slogan =
    lang === 'az'
      ? 'Seherin yeni imzasi'
      : lang === 'ru'
      ? 'Novaya podpis goroda'
      : "The city's new signature";
  doc.text(slogan, cx, 134, { align: 'center' });

  // Cover Executive Summary
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(205, 198, 186);
  const coverBody =
    lang === 'az'
      ? 'Muasir memarliq, qovsvari eyvanlar, avtomobilsiz merkezi park ve besulduzlu infrastrukturun vehdetinde yeni yasayis tecrubesi.'
      : 'Contemporary limestone architecture, sweeping curved corner balconies, a car-free central park, and five-star residential hospitality.';
  doc.text(doc.splitTextToSize(coverBody, 130), cx, 154, { align: 'center' });

  // Footer info on cover
  doc.setFontSize(9);
  doc.setTextColor(201, 161, 91);
  doc.text('OFFICIAL DIGITAL BROCHURE  |  WWW.AVENUERESIDENCE.AZ', cx, h - 26, { align: 'center' });

  // Page 2: Architecture, Amenities & Contact
  doc.addPage();
  doc.setFillColor(12, 12, 12);
  doc.rect(0, 0, w, h, 'F');
  doc.setDrawColor(201, 161, 91);
  doc.setLineWidth(0.25);
  doc.rect(14, 14, w - 28, h - 28);

  doc.setTextColor(201, 161, 91);
  doc.setFont('times', 'normal');
  doc.setFontSize(20);
  doc.text('AVENUE RESIDENCE — OVERVIEW', 24, 34);

  doc.setDrawColor(201, 161, 91);
  doc.line(24, 38, w - 24, 38);

  doc.setTextColor(241, 233, 220);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('BRAND PILLARS', 24, 52);

  const pillars = [
    '01. Contemporary Architecture — Warm travertine piers, curved ivory corner balconies, and planted rooftops.',
    '02. Prestige — Quiet material refinement and double-height curved glazed reception lobbies.',
    '03. Trust — 24/7 multi-tier security, acoustic privacy, and full pedestrian courtyard safety.',
    '04. Quality — Engineered for enduring residential comfort and long-term ownership value.',
  ];
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(208, 201, 190);
  let y = 60;
  pillars.forEach((p) => {
    const lines = doc.splitTextToSize(p, w - 48);
    doc.text(lines, 24, y);
    y += lines.length * 5.5 + 3;
  });

  y += 6;
  doc.setTextColor(241, 233, 220);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('EXCLUSIVE INFRASTRUCTURE', 24, y);
  y += 8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(208, 201, 190);
  AMENITIES_DATA.forEach((a, idx) => {
    const line = `${String(idx + 1).padStart(2, '0')}. ${a.titleEn} — ${a.shortEn}`;
    const wrapped = doc.splitTextToSize(line, w - 48);
    doc.text(wrapped, 24, y);
    y += wrapped.length * 5 + 2.5;
  });

  // Contact box
  y = Math.max(y + 8, h - 72);
  doc.setDrawColor(201, 161, 91);
  doc.setFillColor(21, 21, 21);
  doc.rect(24, y, w - 48, 38, 'FD');

  doc.setTextColor(201, 161, 91);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('PRIVATE SALES GALLERY & INVESTOR DESK', 30, y + 10);

  doc.setTextColor(241, 233, 220);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Telephone: ${siteContent.phoneDisplay}`, 30, y + 18);
  doc.text(`Email: ${siteContent.emailDisplay}`, 30, y + 24);
  doc.text(`Hours: ${siteContent.workingHoursEn}`, 30, y + 30);

  doc.setTextColor(150, 145, 138);
  doc.setFontSize(7.5);
  doc.text(
    'Note: Architectural renders, sample unit tables, and financial illustrations are informational demonstration content pending final contract release.',
    24,
    h - 20
  );

  doc.save('Avenue_Residence_Official_Brochure.pdf');
}
