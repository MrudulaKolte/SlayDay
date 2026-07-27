import { useState, useEffect } from 'react';
import { format } from 'date-fns';

export interface LiveClockState {
  timeStr: string;
  dateStr: string;
  dayOfWeek: string;
  greeting: string;
}

export function useLiveClock(format24h: boolean = false): LiveClockState {
  const [clock, setClock] = useState<LiveClockState>({
    timeStr: '--:-- --',
    dateStr: '---- -- --',
    dayOfWeek: '-------',
    greeting: 'Welcome',
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const hour = now.getHours();
      let greeting = 'Good Morning';
      if (hour >= 12 && hour < 17) {
        greeting = 'Good Afternoon';
      } else if (hour >= 17 || hour < 5) {
        greeting = 'Good Evening';
      }

      const timeFormatPattern = format24h ? 'HH:mm:ss' : 'hh:mm:ss a';

      setClock({
        timeStr: format(now, timeFormatPattern),
        dateStr: format(now, 'MMMM d, yyyy'),
        dayOfWeek: format(now, 'EEEE'),
        greeting,
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [format24h]);

  return clock;
}
