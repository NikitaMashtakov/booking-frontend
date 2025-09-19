import { useState, type FC } from "react";
import styles from "./SearchBar.module.css";
import { Calendar } from "./Calendar/Calendar";
import DateRangePickerInput from "./Calendar/DateRangePickerInput";
import "./Calendar/CalendarTheme.css";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

type SearchBarProps = {
  title?: string;
};

export const SearchBar: FC<SearchBarProps> = () => {
  const [dates, setDates] = useState<{
    startDate: Date | null;
    endDate: Date | null;
  }>({
    startDate: null,
    endDate: null,
  });

  return (
    <div className={styles.container}>
      <div className="drp-input">
        <DateRangePickerInput
          value={dates}
          onChange={(r) => setDates(r)}
          className="my-dates"
          disabledDates={[]}
        />
      </div>
    </div>
  );
};
