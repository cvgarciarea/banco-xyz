export type Transfer = {
  value: number;
  date: string;
  currency: string;
  payeer: {
    document: string;
    name: string;
  };
  recipientDocument: string;
};

export const transfers: Transfer[] = [
  {
    value: 123,
    date: "2026-12-02",
    currency: "UYU",
    payeer: {
      document: "jorge123",
      name: "Jorge Acosta",
    },
    recipientDocument: "miguel123",
  },
  {
    value: 100,
    date: "2026-03-15",
    currency: "UYU",
    payeer: {
      document: "jorge123",
      name: "Jorge Acosta",
    },
    recipientDocument: "miguel123",
  },
  {
    value: 45,
    date: "2026-10-10",
    currency: "UYU",
    payeer: {
      document: "maria01",
      name: "Maria Rodriguez",
    },
    recipientDocument: "miguel123",
  },
  {
    value: 945,
    date: "2026-06-21",
    currency: "UYU",
    payeer: {
      document: "maria123",
      name: "Maria Rodriguez",
    },
    recipientDocument: "jorge123",
  },
  {
    value: 452,
    date: "2026-07-25",
    currency: "UYU",
    payeer: {
      document: "jorge123",
      name: "Jorge Acosta",
    },
    recipientDocument: "miguel123",
  },
  {
    value: 215,
    date: "2026-11-04",
    currency: "UYU",
    payeer: {
      document: "jorge123",
      name: "Jorge Acosta",
    },
    recipientDocument: "maria123",
  },
  {
    value: 100,
    date: "2026-12-01",
    currency: "UYU",
    payeer: {
      document: "maria123",
      name: "Maria Rodriguez",
    },
    recipientDocument: "jorge123",
  },
];
