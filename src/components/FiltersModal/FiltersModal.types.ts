export type Filters = {
  valueRangeLow: number | null;
  valueRangeHigh: number | null;
  dateRangeStart: Date | null;
  dateRangeEnd: Date | null;
};

export type FiltersModalProps = {
  visible: boolean;
  onDismiss: () => void;
  onSubmit?: (filters: Filters) => void;
};
