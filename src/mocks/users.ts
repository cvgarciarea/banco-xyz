export type MockUser = {
  auth: {
    username: string;
    password: string;
    token: string;
  };

  profile: {
    id: number;
    name: string;
    email: string;
    document: string;
  };

  account: {
    balance: number;
    currency: string;
  };
};

export const users: MockUser[] = [
  {
    auth: {
      username: "miguel",
      password: "123456",
      token: "miguel-token",
    },
    profile: {
      id: 2,
      name: "Miguel Barrios",
      email: "miguelb@mail.com",
      document: "miguel123",
    },
    account: {
      balance: 4523,
      currency: "UYU",
    },
  },
  {
    auth: {
      username: "jorge",
      password: "123456",
      token: "jorge-token",
    },
    profile: {
      id: 452,
      name: "Jorge Acosta",
      email: "jorgea@mail.com",
      document: "jorge123",
    },
    account: {
      balance: 4523,
      currency: "UYU",
    },
  },
  {
    auth: {
      username: "maria",
      password: "123456",
      token: "maria-token",
    },
    profile: {
      id: 9,
      name: "Maria Rodriguez",
      email: "mariar@mail.com",
      document: "maria123",
    },
    account: {
      balance: 9999,
      currency: "UYU",
    },
  },
];
