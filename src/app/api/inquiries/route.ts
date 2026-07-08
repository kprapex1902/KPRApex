import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const getFilePath = () => {
  return path.join(process.cwd(), 'inquiries.json');
};

const sendConfirmationEmail = async (lead: any) => {
  const logFile = path.join(process.cwd(), 'sent_emails.txt');
  const dateStr = new Date().toISOString();
  
  // Format details for local logs and dynamic parameters
  const clientName = lead.name;
  const clientEmail = lead.email;
  const clientPhone = lead.phone || 'N/A';
  const clientCompany = lead.company || 'N/A';
  const selectedServices = lead.services ? lead.services.join(', ') : 'N/A';
  const targetTimeline = lead.timeline || 'Flexible';
  const estimatedCost = lead.estimatedCost || 'N/A';
  const estimatedHours = lead.hours || 0;
  const projectDescription = lead.description || 'No additional message.';
  const orderId = lead.id;
  const submissionDate = lead.date || new Date().toLocaleDateString();

  const emailBody = `
============================================================
DATE: ${dateStr}
TO: ${clientEmail}
SUBJECT: KPR Apex Project Scoping Confirmation - Order ${orderId}
============================================================

Dear ${clientName},

Thank you for choosing KPR Apex! This is an automated email confirmation regarding your recent project inquiry.

We have successfully registered your inquiry in our Administrative CRM Dashboard.
Here is a summary of your requested project parameters:
  - Project ID: ${orderId}
  - Company: ${clientCompany}
  - Contact Phone: ${clientPhone}
  - Capabilities Selected: ${selectedServices}
  - Target Timeline: ${targetTimeline}
  - Estimated Cost: ${estimatedCost}
  - Estimated Effort: ${estimatedHours} hrs
  - Project Details: ${projectDescription}

What's Next?
Our team is reviewing your requirements. We will contact you at your email (${clientEmail}) or phone (${clientPhone}) soon to arrange a technical scoping call and finalize details.

If you wish to make any changes, you can reach out directly via:
  - Email: kprapex1902@gmail.com

Warm regards,
The KPR Apex Engineering Core
============================================================
`;

  try {
    // Append to local log file for testing/development visibility
    fs.appendFileSync(logFile, emailBody + '\n');
    console.log(`[Mail Log] Simulated email confirmation logged in sent_emails.txt`);
  } catch (err) {
    console.error('Failed to log email to sent_emails.txt:', err);
  }

  // Retrieve EmailJS env variables
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateIdAdmin = process.env.EMAILJS_TEMPLATE_ID_ADMIN;
  const templateIdCustomer = process.env.EMAILJS_TEMPLATE_ID_CUSTOMER;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  const hasCredentials = serviceId && publicKey && (templateIdAdmin || templateIdCustomer);

  if (!hasCredentials || serviceId.includes('your_') || publicKey.includes('your_')) {
    console.log('[EmailJS] Environment credentials not set. Skipping live EmailJS REST dispatches.');
    return;
  }

  // 1. Send Notification Email to Owner (templateIdAdmin - template_apj60xc)
  if (templateIdAdmin && !templateIdAdmin.includes('your_')) {
    try {
      const payload: any = {
        service_id: serviceId,
        template_id: templateIdAdmin,
        user_id: publicKey,
        template_params: {
          name: clientName,
          email: clientEmail,
          phone: clientPhone,
          service: selectedServices,
          date: submissionDate,
          time: targetTimeline, // preferred time mapped to timeline
          project_type: lead.services && lead.services.length > 0 ? lead.services[0] : 'N/A',
          location: clientCompany, // company mapped to location
          message: projectDescription
        }
      };
      
      if (privateKey && !privateKey.includes('your_')) {
        payload.accessToken = privateKey;
      }

      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        console.log(`[EmailJS] Admin notification email sent successfully.`);
      } else {
        const errText = await res.text();
        console.error(`[EmailJS] Failed to send admin notification:`, errText);
      }
    } catch (err) {
      console.error(`[EmailJS] Request error sending admin email:`, err);
    }
  }

  // 2. Send Acknowledgement Email to Client (templateIdCustomer - template_ogn5pzb)
  if (templateIdCustomer && !templateIdCustomer.includes('your_')) {
    try {
      const payload: any = {
        service_id: serviceId,
        template_id: templateIdCustomer,
        user_id: publicKey,
        template_params: {
          name: clientName,
          service: selectedServices,
          date: submissionDate,
          time: targetTimeline,
          phone: clientPhone,
          email: clientEmail
        }
      };

      if (privateKey && !privateKey.includes('your_')) {
        payload.accessToken = privateKey;
      }

      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        console.log(`[EmailJS] Customer acknowledgement email sent successfully.`);
      } else {
        const errText = await res.text();
        console.error(`[EmailJS] Failed to send customer acknowledgement:`, errText);
      }
    } catch (err) {
      console.error(`[EmailJS] Request error sending customer email:`, err);
    }
  }
};

const readLeads = () => {
  const file = getFilePath();
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([], null, 2));
    return [];
  }
  try {
    const data = fs.readFileSync(file, 'utf8');
    return JSON.parse(data);
  } catch (_) {
    return [];
  }
};

const writeLeads = (leads: any) => {
  const file = getFilePath();
  fs.writeFileSync(file, JSON.stringify(leads, null, 2));
};

export async function GET() {
  const leads = readLeads();
  return NextResponse.json(leads);
}

export async function POST(req: Request) {
  try {
    const newLead = await req.json();
    const leads = readLeads();
    leads.unshift(newLead);
    writeLeads(leads);
    
    // Dispatch confirmation emails (logs + EmailJS)
    await sendConfirmationEmail(newLead);
    
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const all = searchParams.get('all');

  if (all === 'true') {
    writeLeads([]);
    return NextResponse.json({ success: true });
  }

  if (id) {
    const leads = readLeads();
    const filtered = leads.filter((l: any) => l.id !== id);
    writeLeads(filtered);
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
}

export async function PUT(req: Request) {
  try {
    const { id, status } = await req.json();
    const leads = readLeads();
    const updated = leads.map((l: any) => {
      if (l.id === id) {
        return { ...l, status };
      }
      return l;
    });
    writeLeads(updated);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
