import { Principal } from '@dfinity/principal';
export const isPrincipal = (id: string | undefined | null) => {
  if (id && typeof id === 'string' && id.length >= 27) {
    try {
      Principal.fromText(id);
      return !0;
    } catch {
      return !1;
    }
  }
  return !1;
};
