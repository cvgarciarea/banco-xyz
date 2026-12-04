export const balanceKeyFactory = {
  all: () => ["my-balance"],
  byUser: (userId?: string | number | null) => [...balanceKeyFactory.all(), userId ?? "no-user"],
};

export const transfersKeyFactory = {
  all: () => ["my-transfers"],
  byUser: (userId?: string | number | null) => [...transfersKeyFactory.all(), userId ?? "no-user"],
  withFilters: ({ userId, search }: { userId: string | number; search: string }) => [
    ...transfersKeyFactory.all(),
    userId,
    search,
  ],
};
