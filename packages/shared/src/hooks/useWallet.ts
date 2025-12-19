import { useCallback, useEffect, useRef } from "react";
import { useArtemis } from "./useArtemis";
import { type WalletAdapter, WalletState } from "@core/types";
import { useWalletState } from "./useWalletState";
import { getWalletName, watchUntill } from "@core/utils";
// import { useNavigate } from "@tanstack/react-router";
import { useToast } from "./useToast";
import { useFetchUserRole } from "./useRole";
export const useWallets = () => {
  const { wallets } = useArtemis();
  const artemis = useArtemis();
  const { update, isConnected, clear } = useWalletState();
  const { mutate } = useFetchUserRole();

  useEffect(() => {
    if (isConnected) {
      mutate(undefined);
    }
  }, [isConnected, mutate]);
  // const navigate = useNavigate();
  const { showToast } = useToast();
  const connect = useCallback(
    async (id: string) => {
      if (isConnected) return;
      update({ isConnecting: !0 });
      try {
        const principalId = await artemis.connect(id);
        if (principalId && typeof principalId === "string") {
          update({
            isConnected: !0,
            principalId: principalId,
            isConnecting: !1,
            accountId: principalId,
            showWalletModal: !1,
            isAdmin: !1,
            isDeveloper: !1,
          });
        }
      } catch {
        update({
          isConnecting: !1,
          showWalletModal: !1,
          isAdmin: !1,
          isDeveloper: !1,
        });
      }
    },
    [artemis, isConnected, update]
  );

  const logOut = async () => {
    const res = await artemis.disconnect();
    if (res) {
      clear();
      showToast({
        title: "Logged out",
        message: "Logged out successfully",
      });
      update({
        accountId: undefined,
        principalId: undefined,
        isConnected: !1,
        isAdmin: !1,
        isDeveloper: !1,
      });
      window.location.href = window.location.origin;
      window.location.reload();
      // navigate({ to: "/" });
    }
  };
  const autoConnect = useCallback(async () => {
    const selectedWallet = getWalletName();

    if (selectedWallet && !isConnected) {
      connect(selectedWallet);
    }
  }, [connect, isConnected]);

  const checkWalletLaded = useCallback(
    (id: string) => {
      return (
        (wallets as WalletAdapter[]).findIndex(
          (wallet) =>
            wallet.id === id &&
            wallet.adapter.readyState !== WalletState.NotDetected
        ) > -1
      );
    },
    [wallets]
  );
  const browserExtensionDetected = useRef<boolean>(false);
  useEffect(() => {
    const selectedWallet = getWalletName();
    if (!selectedWallet || browserExtensionDetected.current) return;
    watchUntill(
      () => checkWalletLaded(selectedWallet),
      () => {
        browserExtensionDetected.current = !0;
        autoConnect();
      },
      {
        interval: 500,
        retries: 20,
        onFail: () =>
          update({
            isConnecting: !1,
          }),
      }
    );
  }, [autoConnect, checkWalletLaded, update]);

  return {
    wallets: wallets as WalletAdapter[],
    connect,
    logOut,
  };
};
