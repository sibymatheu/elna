import { useAtom } from "jotai";
import { userWallet } from "../state/user";
import { type UserWallet } from "@core/types";
import { useGetProfile } from "./useGetProfile";

export const useWalletState = () => {
  const [state, set] = useAtom(userWallet);
  const { data, refetch, isLoading } = useGetProfile(state.principalId);

  const update = (state: Partial<UserWallet>) =>
    set((prev) => ({
      ...prev,
      ...state,
    }));
  const openModal = () => {
    if (state.isConnected || state.isConnecting) {
      return;
    }

    update({
      showWalletModal: !0,
    });
  };

  const closeModal = () => {
    if (state.isConnecting) return;
    update({
      showWalletModal: !1,
    });
  };
  const clear = () => {
    update({
      isConnected: !1,
      principalId: "",
      accountId: "",
      isConnecting: !1,
      isFetchingRoles: !1,
    });
  };

  return {
    ...state,
    update,
    openModal,
    closeModal,
    clear,
    profile: data,
    refetchProfile: refetch,
    profileActive: isLoading ? !0 : !!data,
  };
};
