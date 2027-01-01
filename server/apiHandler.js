// Zero-dependency backend API handler for Resend/Brevo email dispatch and Supabase lead logging

// royalhaven.com.ng is verified in Resend, so always send from the branded domain address.
// (The onboarding@resend.dev sandbox sender can only deliver to the Resend account owner.)
export const VERIFIED_SENDER = 'Royal Haven Inquiries <inquiries@royalhaven.com.ng>';

export function resolveEmailSender(env = process.env) {
  const configured = (env.RESEND_SENDER_EMAIL || '').trim();
  if (!configured || /resend\.dev/i.test(configured)) return VERIFIED_SENDER;
  return configured;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function handleContactSubmission(body, env = process.env) {
  const { fullName, phone, email, propertyType, location, notes } = body;

  if (!fullName || !phone || !email) {
    return {
      status: 400,
      body: { success: false, error: 'Full name, phone, and email are required fields.' }
    };
  }

  const safeFullName = escapeHtml(fullName);
  const safePhone = escapeHtml(phone);
  const safePhoneHref = escapeHtml(String(phone).replace(/[^\d+]/g, ''));
  const safeEmail = escapeHtml(email);
  const safePropertyType = escapeHtml(propertyType || 'General Consultation');
  const safeLocation = escapeHtml(location || 'Not Specified');
  const safeNotes = escapeHtml(notes || 'No additional notes provided.');

  const resendApiKey = env.RESEND_API_KEY;
  const brevoApiKey = env.BREVO_API_KEY;
  const emailSender = resolveEmailSender(env);
  const emailReceiver = env.EMAIL_RECEIVER || env.BREVO_RECEIVER_EMAIL || 'royalhavenrealtyproperty@gmail.com';

  const supabaseUrl = env.VITE_SUPABASE_URL;
  const supabaseKey = env.VITE_SUPABASE_ANON_KEY;

  let emailSent = false;
  let emailError = null;
  let clientEmailSent = false;
  let clientEmailNotice = null;

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0F172A; padding: 24px; text-align: center; border-bottom: 3px solid #8A6218;">
        <h1 style="color: #F8FAFC; margin: 0; font-size: 20px; letter-spacing: 0.5px; font-family: Georgia, serif;">Royal Haven Realty &amp; Property Managers Ltd.</h1>
        <p style="color: #CBD5E1; font-size: 12px; margin: 6px 0 0 0;">Consultation Request</p>
      </div>
      <div style="padding: 28px; color: #1e293b;">
        <h2 style="color: #0f172a; font-size: 18px; margin-top: 0; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px;">Client Details</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; color: #475569; width: 140px; font-weight: 600;">Full Name:</td>
            <td style="padding: 10px 0; color: #0f172a; font-weight: 600;">${safeFullName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #475569; font-weight: 600;">Phone Number:</td>
            <td style="padding: 10px 0; color: #0f172a;"><a href="tel:${safePhoneHref}" style="color: #8A6218; text-decoration: none; font-weight: 600;">${safePhone}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #475569; font-weight: 600;">Email Address:</td>
            <td style="padding: 10px 0; color: #0f172a;"><a href="mailto:${safeEmail}" style="color: #8A6218; text-decoration: none; font-weight: 600;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #475569; font-weight: 600;">Service Required:</td>
            <td style="padding: 10px 0; color: #0f172a; font-weight: 600;">${safePropertyType}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #475569; font-weight: 600;">Property Location:</td>
            <td style="padding: 10px 0; color: #0f172a;">${safeLocation}</td>
          </tr>
        </table>
        
        <div style="margin-top: 24px; padding: 18px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
          <h3 style="margin: 0 0 8px 0; font-size: 14px; color: #334155; font-weight: 700;">Message / Additional Notes</h3>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-line;">${safeNotes}</p>
        </div>
      </div>
      <div style="background: #f8fafc; padding: 16px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 12px; color: #475569;">
        Official lead notification generated from royalhaven.com.ng
      </div>
    </div>
  `;

  // 1. Dispatch Email via Resend REST API (Preferred)
  if (resendApiKey && !resendApiKey.includes('your_')) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: emailSender,
          to: [emailReceiver],
          reply_to: email,
          subject: `New Property Management Inquiry: ${fullName} (${propertyType || 'General'})`,
          html: emailHtml
        })
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error('Resend API Error (Admin Notification):', resendRes.status, errText);
        emailError = `Resend returned ${resendRes.status}: ${errText}`;
      } else {
        emailSent = true;

        // 2. Dispatch Automatic Confirmation Email to the Client (Property Owner)
        if (email && email.includes('@')) {
          try {
            const clientSubject = `Inquiry Received - Royal Haven Realty & Property Managers Ltd.`;
            const clientHtml = `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                <div style="background: #0F172A; padding: 26px; text-align: center; border-bottom: 3px solid #8A6218;">
                  <h1 style="color: #F8FAFC; margin: 0; font-size: 20px; letter-spacing: 0.5px; font-family: Georgia, serif;">Royal Haven Realty &amp; Property Managers Ltd.</h1>
                  <p style="color: #cbd5e1; font-size: 12px; margin: 6px 0 0 0;">Property Management &amp; Asset Advisory</p>
                </div>
                <div style="padding: 30px; color: #1e293b;">
                  <h2 style="color: #0f172a; font-size: 20px; margin-top: 0;">Inquiry Received</h2>
                  <p style="color: #334155; font-size: 15px; line-height: 1.6;">Dear <strong>${safeFullName}</strong>,</p>
                  <p style="color: #334155; font-size: 15px; line-height: 1.6;">
                    Thank you for contacting <strong>Royal Haven Realty &amp; Property Managers Ltd.</strong> We have received your inquiry regarding <strong>${safePropertyType}</strong>.
                  </p>
                  <div style="margin: 22px 0; padding: 18px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <h4 style="margin: 0 0 8px 0; color: #0f172a; font-size: 14px;">Next Steps</h4>
                    <p style="margin: 0; font-size: 13px; color: #334155; line-height: 1.6;">
                      A senior property manager is reviewing your requirements. We will reach out within 24 business hours to discuss management terms and inspection scheduling.
                    </p>
                  </div>
                  <p style="color: #334155; font-size: 14px; line-height: 1.6;">
                    For urgent inquiries, call or WhatsApp our management desk directly at <a href="tel:+2348153785297" style="color: #8A6218; font-weight: bold; text-decoration: none;">+234 815 378 5297</a>.
                  </p>
                  <p style="color: #475569; font-size: 13px; margin-top: 24px;">
                    Warm regards,<br>
                    <strong style="color: #0f172a;">Client Relations Team</strong><br>
                    Royal Haven Realty &amp; Property Managers Ltd.
                  </p>
                </div>
                <div style="background: #0F172A; padding: 16px; text-align: center; font-size: 11px; color: #cbd5e1;">
                  Lagos &amp; Ogun State, Nigeria — <a href="https://www.royalhaven.com.ng" style="color: #E2BD6B; text-decoration: none;">www.royalhaven.com.ng</a>
                </div>
              </div>
            `;

            const clientRes = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${resendApiKey}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                from: emailSender,
                to: [email],
                reply_to: 'royalhavenrealtyproperty@gmail.com',
                subject: clientSubject,
                html: clientHtml
              })
            });

            if (clientRes.ok) {
              clientEmailSent = true;
            } else {
              const clientErrText = await clientRes.text();
              console.warn('Resend Client Auto-Confirmation Notice:', clientRes.status, clientErrText);
              if (clientRes.status === 403 || clientErrText.includes('testing emails')) {
                clientEmailNotice = 'Client auto-confirmation blocked by Resend: custom domain verification needed at resend.com/domains';
              }

              // Fallback to Brevo for client confirmation if available
              if (brevoApiKey && !brevoApiKey.includes('your_')) {
                try {
                  const brevoClientRes = await fetch('https://api.brevo.com/v3/smtp/email', {
                    method: 'POST',
                    headers: {
                      'api-key': brevoApiKey,
                      'Content-Type': 'application/json',
                      'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                      sender: {
                        name: 'Royal Haven Realty',
                        email: env.BREVO_SENDER_EMAIL || 'royalhavenrealtyproperty@gmail.com'
                      },
                      to: [{ email: email, name: fullName }],
                      subject: clientSubject,
                      htmlContent: clientHtml
                    })
                  });
                  if (brevoClientRes.ok) {
                    clientEmailSent = true;
                    clientEmailNotice = 'Sent via Brevo fallback';
                  }
                } catch (bErr) {
                  console.warn('Brevo client fallback error:', bErr.message);
                }
              }
            }
          } catch (clientErr) {
            console.warn('Note: Client auto-confirmation exception:', clientErr.message);
          }
        }
      }
    } catch (err) {
      console.error('Resend network error:', err);
      emailError = err.message;
    }
  }
  // Fallback: Dispatch via Brevo REST API
  else if (brevoApiKey && !brevoApiKey.includes('your_')) {
    try {
      const emailPayload = {
        sender: {
          name: 'Royal Haven Website',
          email: env.BREVO_SENDER_EMAIL || 'royalhavenrealtyproperty@gmail.com'
        },
        to: [
          {
            email: emailReceiver,
            name: 'Royal Haven Management'
          }
        ],
        replyTo: {
          email: email,
          name: fullName
        },
        subject: `New Property Management Inquiry: ${fullName} (${propertyType || 'General'})`,
        htmlContent: emailHtml
      };

      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': brevoApiKey,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(emailPayload)
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error('Brevo API Error:', res.status, errText);
        emailError = `Brevo returned ${res.status}: ${errText}`;
      } else {
        emailSent = true;
      }
    } catch (err) {
      console.error('Brevo network error:', err);
      emailError = err.message;
    }
  }

  // 2. Save Inquiry to Supabase (if configured)
  let dbSaved = false;
  if (supabaseUrl && supabaseKey && !supabaseUrl.includes('your-project')) {
    try {
      const dbPayload = {
        name: fullName,
        phone: phone,
        email: email,
        service: propertyType,
        location: location || '',
        notes: notes || '',
        created_at: new Date().toISOString()
      };

      const dbHeaders = {
        'apikey': supabaseKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      };
      if (typeof supabaseKey === 'string' && supabaseKey.split('.').length === 3) {
        dbHeaders['Authorization'] = `Bearer ${supabaseKey}`;
      }

      const dbRes = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
        method: 'POST',
        headers: dbHeaders,
        body: JSON.stringify(dbPayload)
      });

      if (dbRes.ok) {
        dbSaved = true;
      } else {
        console.warn('Supabase lead save notice:', dbRes.status, await dbRes.text());
      }
    } catch (dbErr) {
      console.warn('Supabase error logging lead:', dbErr.message);
    }
  }

  if (!emailSent && !dbSaved) {
    return {
      status: 502,
      body: {
        success: false,
        emailSent,
        clientEmailSent,
        clientEmailNotice,
        dbSaved,
        emailError,
        error: 'Unable to send or save your inquiry right now. Please try again or contact us directly.'
      }
    };
  }

  return {
    status: 200,
    body: {
      success: true,
      emailSent,
      clientEmailSent,
      clientEmailNotice,
      dbSaved,
      emailError,
      message: 'Consultation request received successfully.'
    }
  };
}
