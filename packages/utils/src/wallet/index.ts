export const getWalletName = () => {
  const val = localStorage.getItem('dfinityWallet');
  return val && val.trim() ? val.trim() : !1;
};
