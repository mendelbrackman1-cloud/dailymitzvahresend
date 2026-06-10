import { Resend } from 'resend';
import { fetchAndFilterUsers } from './fetchAndFilter.js';

async function run() {
  const resend = new Resend('re_123456789'); // ⚠️ Your Resend Key

  console.log("⏰ Fetching and filtering users...");
  const usersToRemind = await fetchAndFilterUsers();

  if (!usersToRemind || usersToRemind.length === 0) {
    console.log("ℹ️ No reminders scheduled for this hour.");
    return;
  }

  console.log(`✉️ Sending ${usersToRemind.length} email(s)...`);
  for (const user of usersToRemind) {
    try {
      const data = await resend.emails.send({
        from: 'Reminders <onboarding@resend.dev>', 
        to: [user.email],                         
        subject: 'Your Scheduled Reminder',
        html: `<strong>Hi ${user.full_name || 'there'},</strong><br>This is your reminder!`,
      });
      console.log(`🚀 SENT to ${user.email} (ID: ${data.id})`);
    } catch (error) {
      console.log(`💥 FAILED to send to ${user.email}: ${error.message}`);
    }
  }
}

run();