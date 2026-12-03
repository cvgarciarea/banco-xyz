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
      username: "test01",
      password: "123456",
      token: "testing-token-01",
    },
    profile: {
      id: 2,
      name: "Testing User 01",
      email: "test01@mail.com",
      document: "123",
    },
    account: {
      balance: 4523,
      currency: "UYU",
    },
  },
];
