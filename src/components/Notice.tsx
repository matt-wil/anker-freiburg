import { MdCalendarToday } from "react-icons/md";
import { cn } from "@/lib/utils";

export interface HolidayDateItem {
  label: string;
  hours: string;
}

interface HolidayNoticeProps {
  title: string;
  dates: HolidayDateItem[];
  note?: string;
  className?: string;
}

export function HolidayNotice({
  title,
  dates,
  note,
  className,
}: HolidayNoticeProps) {
  if (dates.length === 0) return null;

  return (
    <aside
      aria-label={title}
      className={cn(
        "w-full max-w-xs rounded-xl border border-white/15 bg-[#1b272a]/85 p-4 text-white shadow-2xl backdrop-blur-md",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/80">
        <MdCalendarToday
          className="h-4 w-4 shrink-0 text-white/70"
          aria-hidden="true"
        />
        <span>{title}</span>
      </div>

      <ul className="mt-3 space-y-1.5 text-sm">
        {dates.map((item) => (
          <li
            key={`${item.label}-${item.hours}`}
            className="flex items-center justify-between gap-4 border-b border-white/10 pb-1 last:border-b-0 last:pb-0"
          >
            <span className="text-white/75">{item.label}</span>
            <span className="font-medium text-white">{item.hours}</span>
          </li>
        ))}
      </ul>

      {note && (
        <p className="mt-2.5 text-xs leading-relaxed text-white/60">{note}</p>
      )}
    </aside>
  );
}
