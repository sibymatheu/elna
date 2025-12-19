import { Flex, Skeleton } from "@chakra-ui/react";
import {
  AuthGuard,
  AvatarProfile,
  ClipboardText,
  CoveredLoader,
  useGetProfile,
  useWalletState,
} from "@core/shared";
import { generatePageTitle, shortenPrincipalId } from "@core/utils";
import { useParams } from "@tanstack/react-router";
import { ProfileContext } from "../../context/profile";

import { useMemo } from "react";
import { useProfileContext } from "../../hooks/useProfileContext";
import { ProfileSections } from "./Sections";
import { Helmet } from "react-helmet";

const ProfileCover: React.FC = () => {
  const { principalId: id } = useProfileContext();
  const { data, isLoading } = useGetProfile(id);
  return (
    <Flex
      direction={"row"}
      gap={4}
      justifyContent={"center"}
      alignItems={"center"}
    >
      <Helmet>
        <title>{generatePageTitle("Profile")}</title>
      </Helmet>
      <Flex w="80px">
        <AvatarProfile borderRadius={15} boxSize={"70px"} />
      </Flex>
      <Flex direction={"column"}>
        <Flex fontSize={20} fontWeight={"bold"}>
          <Skeleton isLoaded={!!(id && !isLoading)} minW={20} minH={2}>
            {data?.alias ? data?.alias : shortenPrincipalId(id)}
          </Skeleton>
        </Flex>
        <Flex opacity={0.5}>
          <ClipboardText content={id ?? ""}>
            {shortenPrincipalId(id)}
          </ClipboardText>
        </Flex>
      </Flex>
    </Flex>
  );
};
export const ProfilePage: React.FC = () => {
  const { principalId, isConnecting } = useWalletState();
  const { id } = useParams({ from: "/profile/$id" });

  const { isOwner, principal, requestWalletConnection } = useMemo((): {
    isOwner: boolean;
    principal: string;
    requestWalletConnection: boolean;
  } => {
    if (id && id === "me") {
      if (principalId) {
        return {
          isOwner: !0,
          principal: principalId,
          requestWalletConnection: !1,
        };
      }
      return {
        isOwner: !1,
        principal: "",
        requestWalletConnection: !0,
      };
    }
    return {
      isOwner: id && principalId && id === principalId,
      principal: id,
      requestWalletConnection: !1,
    };
  }, [id, principalId]);
  return (
    <>
      {requestWalletConnection && <AuthGuard />}
      {!requestWalletConnection && (
        <ProfileContext.Provider
          value={{
            isOwner,
            principalId: principal,
          }}
        >
          <Flex direction={"column"} w="100%">
            <Flex pb={4}>
              <ProfileCover />
            </Flex>
            <Flex w="100%" direction={"column"}>
              {isConnecting && <CoveredLoader />}
              {!isConnecting && <ProfileSections />}
            </Flex>
          </Flex>
        </ProfileContext.Provider>
      )}
    </>
  );
};
