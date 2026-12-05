export type Transfer = {
  id: string;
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
    id: "transfer01",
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
    id: "transfer02",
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
    id: "transfer03",
    value: 45,
    date: "2026-02-01",
    currency: "UYU",
    payeer: {
      document: "maria01",
      name: "Maria Rodriguez",
    },
    recipientDocument: "miguel123",
  },
  {
    id: "transfer04",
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
    id: "transfer05",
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
    id: "transfer06",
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
    id: "transfer07",
    value: 100,
    date: "2026-12-01",
    currency: "UYU",
    payeer: {
      document: "maria123",
      name: "Maria Rodriguez",
    },
    recipientDocument: "jorge123",
  },
  {
    id: "transfer08",
    value: 129,
    date: "2026-08-30",
    currency: "UYU",
    payeer: {
      document: "miguel123",
      name: "Miguel Barrios",
    },
    recipientDocument: "jorge123",
  },
  {
    id: "transfer09",
    value: 683,
    date: "2026-10-10",
    currency: "UYU",
    payeer: {
      document: "miguel123",
      name: "Miguel Barrios",
    },
    recipientDocument: "maria123",
  },
  {
    id: "transfer10",
    value: 439,
    date: "2026-05-26",
    currency: "UYU",
    payeer: {
      document: "miguel123",
      name: "Miguel Barrios",
    },
    recipientDocument: "jorge123",
  },
];
