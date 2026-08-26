import { ShootProject, PaymentRecord } from '../types';
import { calculateProjectProgress } from './storage';

export function generateShootSummaryText(project: ShootProject): string {
  const progress = calculateProjectProgress(project);

  const collectedDetails = project.ownerDetails
    .filter((d) => d.isCollected && d.value?.trim())
    .map((d) => `• ${d.label}: ${d.value}`)
    .join('\n');

  const photosList = project.photos
    .map((p) => `${p.isDone || p.takes.length > 0 ? '✅' : '☐'} ${p.name} (${p.takes.length} takes)`)
    .join('\n');

  const videosList = project.videos
    .map((v) => `${v.isDone || v.takes.length > 0 ? '✅' : '☐'} ${v.name} [${v.recommendedDuration}] (${v.takes.length} takes)`)
    .join('\n');

  const finalCheckList = project.finalChecks
    .map((f) => `${f.isChecked ? '✅' : '☐'} ${f.label}`)
    .join('\n');

  return `🎬 PROMO SHOOT SUMMARY 🎬
=====================================
Business: ${project.businessName.toUpperCase()}
Category: ${project.category}
Location: ${project.location}
Landmark: ${project.landmark || 'N/A'}
Date & Time: ${project.shootDate} at ${project.shootTime}
Contact: ${project.contactPerson} (${project.phoneNumber})
Instagram: ${project.instagramHandle}
Google Maps: ${project.googleMapsLink || 'N/A'}
Status: ${project.status}

📊 SHOOT PROGRESS:
• Owner Info: ${progress.infoDone}/${progress.infoTotal}
• Photos Taken: ${progress.photoDone}/${progress.photoTotal}
• Videos Recorded: ${progress.videoDone}/${progress.videoTotal}
• Overall Completion: ${progress.overallPercent}%

📋 COLLECTED BUSINESS DETAILS:
${collectedDetails || 'No specific details recorded.'}

📸 PHOTO SHOTS LIST:
${photosList}

🎥 VIDEO SHOT LIST:
${videosList}

🚨 FINAL VERIFICATION:
${finalCheckList}

📝 SPECIAL NOTES / BRIEF:
${project.notes || 'None'}

Generated with Promo Shoot Assistant 🚀
=====================================`;
}

export function copyToClipboard(text: string): Promise<boolean> {
  return navigator.clipboard
    .writeText(text)
    .then(() => true)
    .catch(() => {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        document.body.removeChild(textArea);
        return true;
      } catch {
        document.body.removeChild(textArea);
        return false;
      }
    });
}

export function downloadProjectJson(project: ShootProject) {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(project, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  const cleanName = project.businessName.toLowerCase().replace(/[^a-z0-9]/g, '_');
  downloadAnchor.setAttribute('download', `shoot_${cleanName}_${project.shootDate}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function downloadAllProjectsJson(projects: ShootProject[]) {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(projects, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `all_promo_shoots_backup_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function generatePaymentReceiptText(payment: PaymentRecord, currencySymbol: string = '₹'): string {
  const balanceRemaining =
    payment.totalAgreedAmount && payment.totalAgreedAmount > payment.amount
      ? payment.totalAgreedAmount - payment.amount
      : 0;

  return `🧾 PAYMENT RECEIPT / ACKNOWLEDGEMENT 🧾
==========================================
Client / Business: ${payment.clientName}
Service: ${payment.serviceType || 'Promo Shoot Production'}
Date & Time: ${payment.date} ${payment.time || ''}

💰 Amount Received: ${currencySymbol}${payment.amount.toLocaleString()}
📌 Payment Stage: ${payment.paymentType.replace('_', ' ')}
⚡ Payment Mode: ${payment.paymentMode}
👤 Received By: ${payment.receivedInAccount}
${payment.referenceNumber ? `🔢 Ref / UTR: ${payment.referenceNumber}` : ''}
🟢 Status: ${payment.status}

${
  payment.totalAgreedAmount
    ? `Total Deal Package: ${currencySymbol}${payment.totalAgreedAmount.toLocaleString()}
Remaining Balance Due: ${currencySymbol}${balanceRemaining.toLocaleString()}`
    : ''
}
${payment.notes ? `📝 Note: ${payment.notes}` : ''}

Thank you for your business! ✨
Promo Shoot Production Studio 🎬
==========================================`;
}

export function downloadPaymentsCsv(payments: PaymentRecord[], currencySymbol: string = '₹') {
  const headers = [
    'Client / Source',
    'Amount',
    'Status',
    'Payment Type',
    'Payment Mode',
    'Received By (Person)',
    'Date',
    'Time',
    'Total Deal',
    'Reference / UTR',
    'Notes',
  ];

  const rows = payments.map((p) => [
    `"${(p.clientName || '').replace(/"/g, '""')}"`,
    p.amount || 0,
    p.status,
    p.paymentType,
    `"${(p.paymentMode || '').replace(/"/g, '""')}"`,
    `"${(p.receivedInAccount || '').replace(/"/g, '""')}"`,
    p.date || '',
    p.time || '',
    p.totalAgreedAmount || p.amount,
    `"${(p.referenceNumber || '').replace(/"/g, '""')}"`,
    `"${(p.notes || '').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', url);
  downloadAnchor.setAttribute('download', `income_payments_statement_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

