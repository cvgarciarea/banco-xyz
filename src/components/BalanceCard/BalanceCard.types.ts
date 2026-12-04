import type { GetBalanceSuccessResponse } from "@/typedefs/balance";
import type { ErrorResponse } from "@/typedefs/http";

export type BalanceCardProps = {
  isLoading?: boolean;
  isError?: boolean;
  balance: ErrorResponse | GetBalanceSuccessResponse | undefined;
  showTransfersButton?: boolean;
  orientation?: "vertical" | "horizontal";
};
