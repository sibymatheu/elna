import { atom } from "jotai";
import { type UserWallet } from "@core/types";
import { getWalletName } from "@core/utils";
export const userWallet = atom<UserWallet>({
  isConnected: !1,
  isConnecting: !!getWalletName(),
  principalId: "",
  accountId: "",
  showWalletModal: !1,
  isFetchingRoles: !0,
  isAdmin: !1,
  isDeveloper: !1,
});
