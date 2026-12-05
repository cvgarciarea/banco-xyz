import { useAuth } from "@/contexts/Auth";
import { render, screen } from "@testing-library/react-native";
import BalanceCard from "../BalanceCard";

jest.mock("@/contexts/Auth", () => ({
  useAuth: jest.fn(),
}));

const mockedUseAuth = useAuth as jest.Mock;

const fakeUser = { name: "Test User", email: "test@example.com" };

beforeEach(() => {
  jest.clearAllMocks();
  mockedUseAuth.mockReturnValue({ user: fakeUser });
});

describe("BalanceCard", () => {
  it("shows an ActivityIndicator when loading", async () => {
    await render(<BalanceCard isLoading balance={undefined} />);

    // ActivityIndicator has no text; assert the loading branch by absence of user info
    expect(screen.queryByText("Propietario:")).toBeNull();
    expect(screen.queryByText("Error")).toBeNull();
  });

  it("shows the error message when isError is true", async () => {
    await render(<BalanceCard isError balance={undefined} />);

    expect(screen.getByText("Error")).toBeTruthy();
  });

  it("renders the user's name and email", async () => {
    await render(<BalanceCard balance={{ currency: "UYU", accountBalance: 1000 }} />);

    expect(screen.getByText("Test User")).toBeTruthy();
    expect(screen.getByText("(test@example.com)")).toBeTruthy();
  });

  it("renders currency and balance when balance contains currency", async () => {
    await render(<BalanceCard balance={{ currency: "USD", accountBalance: 250.5 }} />);

    expect(screen.getByText("USD")).toBeTruthy();
    expect(screen.getByText("250.5")).toBeTruthy();
  });

  it("does not render the balance block when balance is an ErrorResponse", async () => {
    await render(<BalanceCard balance={{ message: "Something went wrong" } as any} />);

    // The "currency" in balance guard should skip the balance wrapper
    expect(screen.queryByText("USD")).toBeNull();
    expect(screen.queryByText("UYU")).toBeNull();
    // User info still renders
    expect(screen.getByText("Test User")).toBeTruthy();
  });

  it("does not render the balance block when balance is undefined", async () => {
    await render(<BalanceCard balance={undefined} />);

    expect(screen.queryByText("USD")).toBeNull();
    expect(screen.queryByText("UYU")).toBeNull();
    expect(screen.getByText("Test User")).toBeTruthy();
  });
});
