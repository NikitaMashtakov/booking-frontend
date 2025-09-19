import { useState, type FC } from "react";
import styles from "./Calendar.module.css";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "./CalendarTheme.css";
import { type Booking } from "../../../types/types";

type CalendarProps = {
  bookings?: Booking[];
};

export const Calendar: FC<CalendarProps> = ({ bookings }) => {
  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [hideDatePicker, setHideDatePicker] = useState(true);

  const disabledDates = bookings?.flatMap((b) => {
    const start = new Date(b.checkIn);
    const end = new Date(b.checkOut);
    const dates = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      dates.push(new Date(d));
    }
    return dates;
  });

  return (
    <DateRange
      editableDateInputs={true}
      onChange={(item) =>
        setState([
          {
            startDate: item.selection.startDate ?? new Date(),
            endDate: item.selection.endDate ?? new Date(),
            key: "selection",
          },
        ])
      }
      moveRangeOnFirstSelection={false}
      ranges={state}
      disabledDates={disabledDates}
      // className={styles.calendar}
    />
  );
};
