import { getBackendCanister } from "@core/canisters";
import { ENV } from "@core/env";
import axios from "axios";

const ERROR = `Failed to generate access We're having trouble connecting to the server.`;
const getUserToken = async () => {
  try {
    const obj = await getBackendCanister(!1);
    if (obj) {
      const token = await obj.generateUserToken();
      return token;
    }
  } catch {
    return null;
  }
};
export const getAccess = async (
  principalId: string,
  isIntegration: boolean = false
) => {
  try {
    const authCode = await getUserToken();
    if (authCode) {
      const jwt = isIntegration
        ? await loginIntegration(principalId, authCode)
        : await login(principalId, authCode);
      if (jwt.data && jwt.data.access_token) {
        return jwt.data.access_token;
      }
      if (jwt.data && jwt.data.token) {
        return jwt.data.token;
      }
      throw new Error(ERROR);
    }
  } catch {
    throw new Error(ERROR);
  }
};

export const login = (principalId: string, authCode: string) => {
  return axios.post(`${ENV.EXTERNAL_SERVICE_BASE}/login`, {
    user: principalId,
    authcode: authCode,
  });
};

export const loginIntegration = (principalId: string, authCode: string) => {
  return axios.post(`${ENV.VITE_INTEGRATIONS_BASE}/login?m=integration`, {
    principal_id: principalId,
    user_token: authCode,
  });
};
