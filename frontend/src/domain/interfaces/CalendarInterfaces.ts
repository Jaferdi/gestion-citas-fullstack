import { EventClickArg } from '@fullcalendar/core';

export interface CalendarDateClickInfo {
  date: Date;
  dateStr: string;
  allDay: boolean;
  dayEl: HTMLElement;
  jsEvent: MouseEvent;
  view: {
    type: string;
    title: string;
  };
}

export interface CalendarEventClickInfo extends EventClickArg {}
