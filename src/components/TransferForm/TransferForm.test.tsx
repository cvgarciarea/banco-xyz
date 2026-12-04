import { transfer } from "@/api/transfer";
import { useAuth } from "@/contexts/Auth";
import { queryClient } from "@/utils/queryClient";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import TransferForm from "../TransferForm";

// Helper: fresh client per test
function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

// Helper: render with provider
function renderWithClient(ui: React.ReactElement) {
  const queryClient = createTestQueryClient();
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

// --- Mocks ---
jest.mock("@/contexts/Auth", () => ({ useAuth: jest.fn() }));
jest.mock("@/api/transfer", () => ({ transfer: jest.fn() }));
jest.mock("@/utils/queryClient", () => ({
  queryClient: {
    getQueryData: jest.fn(),
    invalidateQueries: jest.fn(),
  },
}));

jest.mock("@/utils/queryKeyFactory", () => ({
  balanceKeyFactory: { all: jest.fn(() => ["balance"]), byUser: jest.fn(() => ["balance", 1]) },
  transfersKeyFactory: { all: jest.fn(() => ["transfers"]) },
}));

// The @expo/ui components don't render in Jest; replace with simple stand-ins
jest.mock("@expo/ui/community/segmented-control", () => {
  const { View } = require("react-native");
  return ({ values, selectedIndex, onChange }: any) => <View testID="segmented-control" />;
});

jest.mock("@expo/ui/community/datetime-picker", () => {
  const { View } = require("react-native");
  return (props: any) => <View testID="date-picker" {...props} />;
});

// Alert needs to be assertable
jest.spyOn(require("react-native").Alert, "alert").mockImplementation(() => {});

const mockedUseAuth = useAuth as jest.Mock;
const mockedTransfer = transfer as jest.Mock;
const mockedQueryClient = queryClient as jest.Mocked<typeof queryClient>;

const fakeUser = { id: 1, name: "Test User", email: "t@e.com" };

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
});

beforeEach(() => {
  jest.clearAllMocks();
  mockedUseAuth.mockReturnValue({ user: fakeUser, token: "fake-token" });
  mockedQueryClient.invalidateQueries.mockResolvedValue(undefined);
});

// --- Tests ---
describe("TransferForm", () => {
  it("renders the initial fields and defaults to instant transfer", async () => {
    await renderWithClient(<TransferForm />);

    expect(screen.getByText("Monto")).toBeTruthy();
    expect(screen.getByText("Moneda")).toBeTruthy();
    expect(screen.getByText("Documento")).toBeTruthy();
    expect(screen.getByText("Transferencia instantánea")).toBeTruthy();
    // Date field hidden because instantly defaults to true
    expect(screen.queryByText("Fecha")).toBeNull();
  });

  it("shows the date field when the switch is turned off", async () => {
    await renderWithClient(<TransferForm />);

    const switchEl = screen.getByTestId("instant-switch");
    await fireEvent(switchEl, "valueChange", false);

    expect(screen.getByText("Fecha")).toBeTruthy();
    expect(screen.getByText("Seleccionar fecha")).toBeTruthy();
  });

  it("blocks submission when the amount exceeds the cached balance", async () => {
    mockedQueryClient.getQueryData.mockReturnValue({ currency: "UYU", accountBalance: 100 });

    await renderWithClient(<TransferForm />);

    await fireEvent.changeText(screen.getByPlaceholderText("0"), "500");
    await fireEvent.changeText(screen.getByPlaceholderText("Persona que recibe"), "12345678");
    await fireEvent.press(screen.getByText("Transferir"));

    await waitFor(() => {
      expect(screen.getByText("You don't have enough money")).toBeTruthy();
    });
    expect(mockedTransfer).not.toHaveBeenCalled();
  });

  it("submits successfully, invalidates queries and shows an alert", async () => {
    mockedQueryClient.getQueryData.mockReturnValue({ currency: "UYU", accountBalance: 1000 });
    mockedTransfer.mockResolvedValue({ status: "success" });

    await renderWithClient(<TransferForm />);

    await fireEvent.changeText(screen.getByPlaceholderText("0"), "50");
    await fireEvent.changeText(screen.getByPlaceholderText("Persona que recibe"), "12345678");
    await fireEvent.press(screen.getByText("Transferir"));

    await waitFor(() => {
      expect(mockedTransfer).toHaveBeenCalledWith({
        token: "fake-token",
        value: 50,
        currency: "UYU",
        recipientDocument: "12345678",
        transferDate: null,
      });
    });

    await waitFor(() => {
      expect(mockedQueryClient.invalidateQueries).toHaveBeenCalledWith({ queryKey: ["balance"] });
      expect(mockedQueryClient.invalidateQueries).toHaveBeenCalledWith({ queryKey: ["transfers"] });
    });

    expect(require("react-native").Alert.alert).toHaveBeenCalledWith(
      "Transferencia realizada",
      "La transferencia fue realizada con éxito",
      expect.any(Array),
      expect.any(Object),
    );
  });

  it("shows a backend error message when the API returns one", async () => {
    mockedQueryClient.getQueryData.mockReturnValue({ currency: "UYU", accountBalance: 1000 });
    mockedTransfer.mockResolvedValue({ message: "Insufficient funds" });

    await renderWithClient(<TransferForm />);

    await fireEvent.changeText(screen.getByPlaceholderText("0"), "50");
    await fireEvent.changeText(screen.getByPlaceholderText("Persona que recibe"), "12345678");
    await fireEvent.press(screen.getByText("Transferir"));

    await waitFor(() => {
      expect(screen.getByText("Insufficient funds")).toBeTruthy();
    });
    expect(mockedQueryClient.invalidateQueries).not.toHaveBeenCalled();
  });
});
