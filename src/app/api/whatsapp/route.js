import { NextResponse } from 'next/server';

const LIVE_WHATSAPP_URL = 'http://127.0.0.1:3005/send';
const SENDER_NUMBER = '8178254059';

function cleanPhoneNumber(value = '') {
    return String(value).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
}

function buildMessage(messageParams = {}) {
    const type = messageParams.type;

    if (type === 'reminder') {
        return `Good Morning, ${messageParams.patientName || 'User'}!
Time to take your medicines:
${(messageParams.medicines || []).map(medicine => `- ${medicine}`).join('\n')}
Reply DONE when taken.
Reply HELP to speak to our team.
- PulseFlow`;
    }

    if (type === 'nominee_alert') {
        return `Alert: ${messageParams.patientName || 'The patient'} has not confirmed taking medicines. Please check on them.
- PulseFlow`;
    }

    if (type === 'nominee_registered') {
        return `Hello ${messageParams.nomineeName || 'there'}, ${messageParams.patientName || 'a patient'} has registered you as their PulseFlow nominee.

You will receive medicine reminders, missed-dose alerts, refill updates, and emergency alerts for them.

Registered from WhatsApp number: +91 ${SENDER_NUMBER}
- PulseFlow`;
    }

    if (type === 'emergency') {
        return `EMERGENCY: ${messageParams.patientName || 'The patient'} has called for an ambulance. Location: ${messageParams.location || 'not available'}.
- PulseFlow`;
    }

    return messageParams.message || 'PulseFlow notification';
}

export async function POST(request) {
    try {
        const { to, message, messageParams = {} } = await request.json();
        const targetNumber = cleanPhoneNumber(to);
        const body = message || buildMessage(messageParams);

        if (!targetNumber || targetNumber.length < 10) {
            return NextResponse.json({ success: false, error: 'Valid WhatsApp number is required.' }, { status: 400 });
        }

        let liveSent = false;
        let liveError = '';

        try {
            const liveResponse = await fetch(LIVE_WHATSAPP_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ to: targetNumber, message: body }),
            });

            liveSent = liveResponse.ok;
            if (!liveResponse.ok) {
                liveError = await liveResponse.text();
            }
        } catch (error) {
            liveError = error.message;
        }

        console.log(`\n============================`);
        console.log(`[PulseFlow WhatsApp]`);
        console.log(`FROM: whatsapp:+91${SENDER_NUMBER}`);
        console.log(`TO: whatsapp:+91${targetNumber}`);
        console.log(`LIVE SENT: ${liveSent ? 'YES' : 'NO'}`);
        if (liveError) console.log(`LIVE ERROR: ${liveError}`);
        console.log(`MESSAGE:\n${body}`);
        console.log(`============================\n`);

        return NextResponse.json({
            success: liveSent,
            liveSent,
            error: liveSent ? '' : 'WhatsApp server is not linked or not running. Start whatsapp-server.js and scan the QR code.',
            message: body,
        }, { status: liveSent ? 200 : 503 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}
