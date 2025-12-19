/* eslint-disable @typescript-eslint/no-explicit-any */

export enum WalletState {
  "Loadable" = "Loadable",
  "NotReady" = "NotReady",
  "Installed" = "Installed",
  "NotDetected" = "NotDetected",
}

export type WalletAdapter = {
  adapter: {
    authClient: boolean;
    connectWallet: (connectObj?: {
      whitelist?: string[];
      host?: string;
    }) => Promise<any>;
    length: number;
    name: string;
    readyState: WalletState;
    url: string;
    icon: string;
    id: string;
  };
  icon: string;
  id: string;
  name: string;
};
