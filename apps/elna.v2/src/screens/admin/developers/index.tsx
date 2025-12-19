import {
  Box,
  Button,
  Link,
  Spinner,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import {
  CoveredLoader,
  useDevelopers,
  useToast,
  useUpdateDeveloperAccess,
} from "@core/shared";
import { QueryKeys } from "@core/types";

import { getVisibility, shortenPrincipalId } from "@core/utils";
import { useQueryClient } from "@tanstack/react-query";
import { Link as TanstackLink } from "@tanstack/react-router";

const ActionButton: React.FC<{ status: string; id: string }> = ({
  status,
  id,
}) => {
  const _status = status.toLowerCase();
  const { mutateAsync, isPending } = useUpdateDeveloperAccess();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const callback = (res: any) => {
    if (res && typeof res === "string") {
      showToast({
        title: "",
        message: res,
      });
    }
    queryClient.invalidateQueries({ queryKey: [QueryKeys.DEVELOPERS] });
  };

  const deny = async () => {
    if (isPending) {
      return;
    }
    const res = await mutateAsync({
      id,
      method: "revokeDeveloperAccess",
    });
    callback(res);
  };

  const enable = async () => {
    if (isPending) {
      return;
    }
    const res = await mutateAsync({
      id,
      method: "enableDeveloperAccess",
    });
    callback(res);
  };

  return (
    <>
      {_status === "approved" && (
        <Button
          onClick={deny}
          _hover={{
            bg: "red.300",
          }}
          colorScheme="red"
          bg="red.500"
          minW={70}
          size={"sm"}
        >
          Deny
        </Button>
      )}

      {_status === "disabled" && (
        <Button
          size={"sm"}
          minW={70}
          onClick={enable}
          colorScheme="green"
          bg="green.500"
        >
          Enable
        </Button>
      )}

      {isPending && <Spinner size={"sm"} ml={2} />}
    </>
  );
};
export const ViewDevelopers: React.FC = () => {
  const { data, isLoading } = useDevelopers();

  return (
    <Box w="100%">
      <TableContainer
        sx={{
          "td,th": {
            borderColor: "theme.dark.100",
          },
        }}
      >
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Alias</Th>
              <Th>Email</Th>
              <Th>Profile</Th>
              <Th>Status</Th>
              <Th>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {isLoading && (
              <Tr>
                <Td colSpan={5}>
                  <CoveredLoader />
                </Td>
              </Tr>
            )}

            {data &&
              data.length > 0 &&
              data.map((developer) => {
                return (
                  <Tr key={developer.id}>
                    <Td>{developer.alias}</Td>
                    <Td>{developer.email}</Td>
                    <Td>
                      <Link
                        as={TanstackLink}
                        to={`/profile/${developer.principal.toString()}`}
                      >
                        {shortenPrincipalId(developer.principal.toString())}
                      </Link>
                    </Td>
                    <Td>{getVisibility(developer.status)}</Td>
                    <Td>
                      <ActionButton
                        status={getVisibility(developer.status) as string}
                        id={developer.id}
                      />
                    </Td>
                  </Tr>
                );
              })}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
};
