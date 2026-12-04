import { backendDate } from "./formatDate";

export const balanceKeyFactory = {
  all: () => ["my-balance"],
  byUser: (userId?: string | number | null) => [...balanceKeyFactory.all(), userId ?? "no-user"],
};

export const transfersKeyFactory = {
  all: () => ["my-transfers"],
  byUser: (userId?: string | number | null) => [...transfersKeyFactory.all(), userId ?? "no-user"],
  withFilters: ({
    userId,
    search,
    low,
    high,
    dateStart,
    dateEnd,
  }: {
    userId: string | number;
    search: string;
    low: number | null;
    high: number | null;
    dateStart: Date | null;
    dateEnd: Date | null;
  }) => [
    ...transfersKeyFactory.all(),
    userId,
    search,
    low,
    high,
    dateStart ? backendDate(dateStart) : null,
    dateEnd ? backendDate(dateEnd) : null,
  ],
};
