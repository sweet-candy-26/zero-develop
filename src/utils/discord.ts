import type { BookingData } from '../components/BookingEngine';
import { CAPABILITIES } from '../data/capabilities';

export const DISCORD_WEBHOOK_URL =
  'https://discord.com/api/webhooks/1575534399619989635/YpC5UX8v35z-kZ1pnY5wkaTGrjUHa-dUVWgK5VyFIwzvXXOvXlsAvKKO-tCym66nRBps';

export async function sendDiscordMissionNotification(ticket: {
  ticketId: string;
  bookingData: BookingData;
  timestamp: string;
  shaHash: string;
}) {
  try {
    const { ticketId, bookingData, timestamp, shaHash } = ticket;

    // Resolve service titles
    const serviceNames = bookingData.selectedServices
      .map((id) => {
        const found = CAPABILITIES.find((c) => c.id === id);
        return found ? found.title : id;
      })
      .join('\n• ');

    // Color code based on priority
    let embedColor = 0x00f0ff; // Cyan
    if (bookingData.priority === 'EMERGENCY_24H') {
      embedColor = 0xff003c; // Tactical Crimson
    } else if (bookingData.priority === 'HIGH') {
      embedColor = 0x00ff88; // Emerald
    }

    const payload = {
      username: 'ZERO EXCEPTION // C2 DISPATCH',
      avatar_url:
        'https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield-alert.png',
      content:
        bookingData.priority === 'EMERGENCY_24H'
          ? '🚨 **CRITICAL ALERT: EMERGENCY 24/7 MISSION BRIEFING RECEIVED** 🚨'
          : '⚡ **NEW VIP MISSION BRIEFING INITIATED**',
      embeds: [
        {
          title: `MISSION DOSSIER: [ ${ticketId} ]`,
          description:
            'A new confidential cybersecurity operation briefing has been transmitted through the zero-knowledge encrypted dispatch console.',
          color: embedColor,
          fields: [
            {
              name: '🎯 Engagement Priority',
              value: `\`${bookingData.priority}\``,
              inline: true,
            },
            {
              name: '🛡️ Target Classification',
              value: `\`${bookingData.targetType}\``,
              inline: true,
            },
            {
              name: '📡 Secure Comms Vector',
              value: `\`[${bookingData.preferredChannel}]\` ${bookingData.contactHandle}`,
              inline: true,
            },
            {
              name: '👤 Client Alias',
              value: bookingData.clientAlias ? `\`${bookingData.clientAlias}\`` : '*Not Specified*',
              inline: true,
            },
            {
              name: '📅 Scheduled Briefing',
              value: `${bookingData.briefingDate} @ ${bookingData.briefingTime} (${bookingData.briefingDuration || '45m'} Duration)`,
              inline: true,
            },
            {
              name: '🔒 Cryptographic Proof',
              value: `\`SHA256: ${shaHash.slice(0, 24)}...\``,
              inline: true,
            },
            {
              name: '⚡ Selected Operation Modules',
              value: serviceNames ? `• ${serviceNames}` : '*None specified*',
              inline: false,
            },
            {
              name: '📝 Scope Brief / Objectives',
              value: bookingData.scopeBrief
                ? `\`\`\`${bookingData.scopeBrief.slice(0, 800)}\`\`\``
                : '*No additional constraints provided.*',
              inline: false,
            },
          ],
          footer: {
            text: 'ZERO EXCEPTION // CLANDESTINE DEFENSE & TACTICAL OPS GROUP',
          },
          timestamp: timestamp,
        },
      ],
    };

    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return response.ok;
  } catch (error) {
    console.warn('[Discord Webhook Dispatch Notice]:', error);
    // Non-blocking fallback so UI continues seamlessly
    return false;
  }
}
