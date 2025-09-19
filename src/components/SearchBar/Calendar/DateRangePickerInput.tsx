import React, { useEffect, useRef, useState } from "react";
import { DateRange, type Range, type RangeKeyDict } from "react-date-range";
import { format } from "date-fns";
import ru from "date-fns/locale/ru";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

type Props = {
  value?: { startDate: Date | null; endDate: Date | null };
  onChange: (range: { startDate: Date; endDate: Date }) => void;
  className?: string;
  disabledDates?: Date[];
};

export default function DateRangePickerInput({
  value,
  className,
  disabledDates,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  // Current range selection
  const [selectedRange, setSelectedRange] = useState<Range>({
    startDate: value?.startDate ?? undefined,
    endDate: value?.endDate ?? undefined,
    key: "selection",
  });

  // Close when clicking outside
  const wrapperRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!isOpen) return;
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  function formatDate(date: Date | null | undefined): string {
    return date ? format(date, "dd LLL", { locale: ru }) : "";
  }

  function handleRangeChange(ranges: RangeKeyDict) {
    const newSelection = ranges.selection as Range;
    setSelectedRange(newSelection);
  }

  return (
    <div className={`drp-input ${className ?? ""}`}>
      <label className="drp-field">
        <span>Прибытие</span>
        <input
          readOnly
          value={formatDate(selectedRange.startDate ?? null)}
          placeholder="Прибытие"
          onClick={() => {
            console.log(selectedRange);
            setIsOpen(true);
          }}
        />
      </label>

      <label className="drp-field">
        <span>Выезд</span>
        <input
          readOnly
          value={formatDate(selectedRange.endDate ?? null)}
          placeholder="Выезд"
          onClick={() => {
            setIsOpen(true);
          }}
        />
      </label>

      {isOpen && (
        <div className="drp-popover" ref={wrapperRef}>
          <DateRange
            ranges={[selectedRange]}
            disabledDates={disabledDates}
            onChange={handleRangeChange}
            moveRangeOnFirstSelection={false}
            showDateDisplay={false}
            months={2}
            direction="horizontal"
            rangeColors={["#7C5CFF"]}
            minDate={new Date()}
            showPreview={false}
            locale={ru}
          />
        </div>
      )}
    </div>
  );
}
