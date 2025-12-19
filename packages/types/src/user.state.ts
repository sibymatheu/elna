export type UserWallet = {
  isConnected: boolean;
  isConnecting: boolean;
  principalId: string;
  accountId: string;
  showWalletModal: boolean;
  isAdmin: boolean;
  isDeveloper: boolean;
  isFetchingRoles: boolean;
};
