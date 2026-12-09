import { getAccessToken, getCurrentUser } from './googleAuth';

export interface CalendarEventPayload {
  name: string;
  email: string;
  phone: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "9:00 AM - 9:15 AM" or "11:00 AM"
  channel: 'WhatsApp Call' | 'Google Meet' | 'Phone Call';
  hostEmail?: string;
  whatsappContact?: string;
  callContact?: string;
}

export interface CreatedEventResult {
  id: string;
  htmlLink: string;
  summary: string;
  start: string;
  end: string;
}

export interface EmailSendResult {
  id: string;
  threadId: string;
}

/**
 * Helper to encode string to URL-safe base64 for Gmail API
 */
function toBase64Url(str: string): string {
  const utf8Bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < utf8Bytes.length; i++) {
    binary += String.fromCharCode(utf8Bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Parse date and timeSlot into RFC3339 strings for Africa/Nairobi (UTC+03:00)
 */
export function parseSlotToRFC3339(dateStr: string, timeSlot: string): { startISO: string; endISO: string } {
  // Extract hour and minute from timeSlot e.g. "9:00 AM" or "2:00 PM"
  const match = timeSlot.match(/(\d+):(\d+)\s*(AM|PM)/i);
  let hour = 10;
  let minute = 0;
  if (match) {
    let parsedHour = parseInt(match[1], 10);
    const parsedMin = parseInt(match[2], 10);
    const period = match[3].toUpperCase();
    if (period === 'PM' && parsedHour < 12) parsedHour += 12;
    if (period === 'AM' && parsedHour === 12) parsedHour = 0;
    hour = parsedHour;
    minute = parsedMin;
  }

  // Format with leading zeros
  const pad = (n: number) => n.toString().padStart(2, '0');
  const startISO = `${dateStr}T${pad(hour)}:${pad(minute)}:00+03:00`;

  // Duration is 15 minutes
  let endMinute = minute + 15;
  let endHour = hour;
  if (endMinute >= 60) {
    endMinute -= 60;
    endHour += 1;
  }
  const endISO = `${dateStr}T${pad(endHour)}:${pad(endMinute)}:00+03:00`;

  return { startISO, endISO };
}

/**
 * Checks if a requested time slot collides with existing events on the primary calendar
 */
export async function checkCalendarConflict(
  dateStr: string,
  timeSlot: string
): Promise<{ isConflict: boolean; conflictingEvent?: string; totalEvents?: number }> {
  const token = await getAccessToken();
  if (!token) {
    // If not signed in to Google, return false (local conflict detection still runs)
    return { isConflict: false };
  }

  try {
    const { startISO, endISO } = parseSlotToRFC3339(dateStr, timeSlot);
    const url = `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${encodeURIComponent(
      startISO
    )}&timeMax=${encodeURIComponent(endISO)}&singleEvents=true`;

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      return { isConflict: false };
    }

    const data = await res.json();
    const items = data.items || [];
    if (items.length > 0) {
      return {
        isConflict: true,
        conflictingEvent: items[0].summary || 'Existing Scheduled Appointment',
        totalEvents: items.length,
      };
    }

    return { isConflict: false, totalEvents: 0 };
  } catch (err) {
    console.warn('Error checking calendar conflict:', err);
    return { isConflict: false };
  }
}

/**
 * Creates an event on the user's primary Google Calendar via Google Calendar API
 */
export async function createGoogleCalendarWalkthrough(
  payload: CalendarEventPayload
): Promise<CreatedEventResult> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in with Google to schedule this session on Google Calendar.');
  }

  const { startISO, endISO } = parseSlotToRFC3339(payload.date, payload.timeSlot);
  const hostEmail = payload.hostEmail || 'ken.vilgax@gmail.com';
  const whatsappNum = payload.whatsappContact || '0722830744';
  const callNum = payload.callContact || '+254 705 790 881';

  let locationText = 'WhatsApp Video Call';
  if (payload.channel === 'Google Meet') {
    locationText = 'Google Meet (Screen Share Walkthrough)';
  } else if (payload.channel === 'Phone Call') {
    locationText = `Phone Call (${payload.phone} / ${callNum})`;
  } else {
    locationText = `WhatsApp Call (${payload.phone} / ${whatsappNum})`;
  }

  const attendeesList: Array<{ email: string; displayName?: string }> = [
    { email: hostEmail, displayName: 'Ken Vilgax (Nuricha Host)' },
  ];
  if (payload.email && payload.email.trim()) {
    attendeesList.push({ email: payload.email.trim(), displayName: payload.name });
  }

  const eventBody = {
    summary: `Nuricha 1-on-1 Walkthrough: ${payload.name} & Ken Vilgax`,
    description: [
      `15-Minute Live Interactive Walkthrough with Ken Vilgax`,
      `Demonstrating TikTok-to-WhatsApp automated bot ordering & live Google Sheets synchronization.`,
      ``,
      `• Participant: ${payload.name}`,
      `• WhatsApp Phone: ${payload.phone}`,
      `• Email: ${payload.email || 'Not provided'}`,
      `• Session Format: ${payload.channel}`,
      `• Host Contact: WhatsApp ${whatsappNum} | Call ${callNum} | Email ${hostEmail}`,
      ``,
      `Powered by Nuricha Automation (Kenya)`,
    ].join('\n'),
    start: {
      dateTime: startISO,
      timeZone: 'Africa/Nairobi',
    },
    end: {
      dateTime: endISO,
      timeZone: 'Africa/Nairobi',
    },
    location: locationText,
    attendees: attendeesList,
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'email', minutes: 60 },
        { method: 'popup', minutes: 15 },
      ],
    },
    conferenceData: payload.channel === 'Google Meet' ? {
      createRequest: {
        requestId: `walkthrough-${Date.now()}`,
        conferenceSolutionKey: { type: 'hangoutsMeet' },
      },
    } : undefined,
  };

  const response = await fetch(
    'https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventBody),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData?.error?.message || `Google Calendar API error (${response.status})`;
    throw new Error(message);
  }

  const data = await response.json();
  return {
    id: data.id,
    htmlLink: data.htmlLink,
    summary: data.summary,
    start: data.start?.dateTime || startISO,
    end: data.end?.dateTime || endISO,
  };
}

/**
 * Sends a confirmation email to the prospect and Ken Vilgax via Gmail API
 */
export async function sendGmailWalkthroughConfirmation(
  payload: CalendarEventPayload,
  calendarEvent?: CreatedEventResult
): Promise<EmailSendResult> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in with Google to send confirmation via Gmail.');
  }

  const currentUser = getCurrentUser();
  const hostEmail = payload.hostEmail || 'ken.vilgax@gmail.com';
  const whatsappNum = payload.whatsappContact || '0722830744';
  const callNum = payload.callContact || '+254 705790881';

  // Determine recipients
  const recipients: string[] = [hostEmail];
  if (payload.email && payload.email.trim()) {
    recipients.push(payload.email.trim());
  }
  if (currentUser?.email && !recipients.includes(currentUser.email)) {
    recipients.push(currentUser.email);
  }

  const toHeader = recipients.join(', ');
  const subject = `Confirmed: 15-Min Live Nuricha Walkthrough with Ken Vilgax (${payload.name})`;

  const calendarRow = calendarEvent?.htmlLink
    ? `<p style="margin: 16px 0;"><a href="${calendarEvent.htmlLink}" style="background-color: #059669; color: #ffffff; padding: 10px 18px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 13px; display: inline-block;">View in Google Calendar</a></p>`
    : '';

  const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; margin: 0; padding: 24px;">
  <div style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
    
    <!-- Header Banner -->
    <div style="background: linear-gradient(135deg, #064e3b 0%, #047857 100%); padding: 28px 24px; color: #ffffff; text-align: left;">
      <span style="background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Nuricha Live Walkthrough</span>
      <h1 style="margin: 12px 0 4px 0; font-size: 22px; font-weight: 800; line-height: 1.2;">15-Minute Session Confirmed!</h1>
      <p style="margin: 0; font-size: 13px; opacity: 0.9;">TikTok-to-WhatsApp Order Automation Demo with Ken Vilgax</p>
    </div>

    <!-- Main Content -->
    <div style="padding: 24px;">
      <p style="font-size: 14px; line-height: 1.6; margin: 0 0 16px 0;">
        Hi <strong>${payload.name}</strong>,
      </p>
      <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 20px 0;">
        Your interactive 1-on-1 walkthrough has been scheduled. Ken Vilgax will guide you through the WhatsApp bot ordering system, TikTok direct bio routing, and real-time Google Sheets synchronization.
      </p>

      <!-- Booking Card -->
      <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 18px; margin-bottom: 20px;">
        <h3 style="margin: 0 0 12px 0; font-size: 14px; font-weight: 700; color: #166534;">Walkthrough Details:</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr>
            <td style="padding: 4px 0; color: #475569; width: 120px;"><strong>Date:</strong></td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${payload.date}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #475569;"><strong>Time (EAT):</strong></td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${payload.timeSlot}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #475569;"><strong>Format:</strong></td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${payload.channel}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #475569;"><strong>WhatsApp:</strong></td>
            <td style="padding: 4px 0; color: #0f172a;">${payload.phone}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #475569;"><strong>Host:</strong></td>
            <td style="padding: 4px 0; color: #0f172a;">Ken Vilgax (${hostEmail})</td>
          </tr>
        </table>

        ${calendarRow}
      </div>

      <!-- What to expect -->
      <div style="margin-bottom: 20px;">
        <h4 style="margin: 0 0 8px 0; font-size: 13px; font-weight: 700; color: #0f172a;">What We Will Cover in 15 Minutes:</h4>
        <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: #475569; line-height: 1.8;">
          <li>Simulating a TikTok customer tapping your bio link directly into WhatsApp.</li>
          <li>Instant bot interactive catalog, price quotes, and delivery location collection.</li>
          <li>Real-time synchronization into Google Sheets and dispatch notifications.</li>
          <li>Answering your specific shop setup questions.</li>
        </ul>
      </div>

      <!-- Host Contacts -->
      <div style="border-top: 1px solid #e2e8f0; padding-top: 16px; font-size: 12px; color: #64748b; line-height: 1.6;">
        <p style="margin: 0 0 6px 0;"><strong>Need to reschedule or reach out right away?</strong></p>
        <p style="margin: 0;">
          WhatsApp: <a href="https://wa.me/254${whatsappNum.replace(/^0/, '')}" style="color: #059669; font-weight: 600;">${whatsappNum}</a> · 
          Call: <a href="tel:${callNum.replace(/[^0-9+]/g, '')}" style="color: #059669; font-weight: 600;">${callNum}</a> · 
          Email: <a href="mailto:${hostEmail}" style="color: #059669; font-weight: 600;">${hostEmail}</a>
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div style="background-color: #f8fafc; padding: 14px 24px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11px; color: #94a3b8;">
      Nuricha · TikTok to WhatsApp Commerce Automation · Nairobi, Kenya
    </div>
  </div>
</body>
</html>
`;

  // Construct raw RFC 2822 message
  const rawLines = [
    `To: ${toHeader}`,
    `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
    `MIME-Version: 1.0`,
    `Content-Type: text/html; charset=UTF-8`,
    `Content-Transfer-Encoding: base64`,
    ``,
    btoa(unescape(encodeURIComponent(htmlBody))),
  ];

  const rawMessage = toBase64Url(rawLines.join('\r\n'));

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw: rawMessage }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData?.error?.message || `Gmail API error (${response.status})`;
    throw new Error(message);
  }

  const data = await response.json();
  return {
    id: data.id,
    threadId: data.threadId,
  };
}

/**
 * Sends a proposal inquiry notification via Gmail
 */
export async function sendGmailInquiryNotification(inquiry: {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email?: string;
  category: string;
  monthlyOrders: string;
  notes: string;
  submittedAt: string;
}): Promise<EmailSendResult> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Please sign in with Google to send inquiry via Gmail.');
  }

  const hostEmail = 'ken.vilgax@gmail.com';
  const recipients: string[] = [hostEmail];
  if (inquiry.email && inquiry.email.trim()) {
    recipients.push(inquiry.email.trim());
  }

  const toHeader = recipients.join(', ');
  const subject = `New Nuricha Store Proposal Request #${inquiry.id} - ${inquiry.businessName}`;

  const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: sans-serif; background-color: #f8fafc; padding: 20px; color: #0f172a;">
  <div style="max-width: 540px; margin: 0 auto; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; padding: 24px;">
    <h2 style="margin-top: 0; color: #047857;">New Custom Deployment Proposal #${inquiry.id}</h2>
    <p>A new shop proposal inquiry was received on Nuricha:</p>
    <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
      <tr><td style="padding: 6px 0; color: #64748b;"><strong>Business:</strong></td><td style="padding: 6px 0; font-weight: 600;">${inquiry.businessName}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;"><strong>Contact Name:</strong></td><td style="padding: 6px 0;">${inquiry.name}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;"><strong>WhatsApp:</strong></td><td style="padding: 6px 0;">${inquiry.phone}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;"><strong>Email:</strong></td><td style="padding: 6px 0;">${inquiry.email || 'N/A'}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;"><strong>Category:</strong></td><td style="padding: 6px 0;">${inquiry.category}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b;"><strong>Monthly Orders:</strong></td><td style="padding: 6px 0;">${inquiry.monthlyOrders}</td></tr>
      <tr><td style="padding: 6px 0; color: #64748b; vertical-align: top;"><strong>Notes:</strong></td><td style="padding: 6px 0;">${inquiry.notes}</td></tr>
    </table>
    <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
      Submitted at ${inquiry.submittedAt} · Reach out on WhatsApp ${inquiry.phone}
    </div>
  </div>
</body>
</html>`;

  const rawLines = [
    `To: ${toHeader}`,
    `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
    `MIME-Version: 1.0`,
    `Content-Type: text/html; charset=UTF-8`,
    `Content-Transfer-Encoding: base64`,
    ``,
    btoa(unescape(encodeURIComponent(htmlBody))),
  ];

  const rawMessage = toBase64Url(rawLines.join('\r\n'));

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw: rawMessage }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData?.error?.message || `Gmail API error (${response.status})`;
    throw new Error(message);
  }

  return response.json();
}
