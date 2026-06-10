import { createClient } from '@base44/sdk';

export async function fetchAndFilterUsers() {
  const base44 = createClient({
    appId: "69d4046b3ba21e0b8d07c6e9",
    headers: {
      "api_key": "ae75cbce151d4c1098e302d00d9b0ac8"
    }
  });

  let users = await base44.entities.User.list();

  const localTimeStr = new Date().toLocaleTimeString("en-US", {
    timeZone: "America/New_York", 
    hour12: false,
    hour: "numeric",
    minute: "2-digit"
  });

  const [currentHour, currentMinute] = localTimeStr.split(':').map(Number);
  
  return users.filter(user => {
    if (!user.reminder_time) return false;

    const timeParts = user.reminder_time.trim().split(':');
    if (timeParts.length < 2) return false;

    const userHour = Number(timeParts[0]);
    const userMinute = Number(timeParts[1]);

    const currentTotalMinutes = (currentHour * 60) + currentMinute;
    const userTotalMinutes = (userHour * 60) + userMinute;
    const windowEndMinutes = currentTotalMinutes + 60;

    return userTotalMinutes >= currentTotalMinutes && userTotalMinutes <= windowEndMinutes;
  });
}