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
  Tooltip,
  Tr,
} from "@chakra-ui/react";
import {
  CoveredLoader,
  usePedningDevelopers,
  useToast,
  useUpdateDeveloperAccess,
} from "@core/shared";
import { QueryKeys } from "@core/types";

import { getVisibility, shortenPrincipalId, trim } from "@core/utils";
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
  const approve = async () => {
    if (isPending) {
      return;
    }
    const res = await mutateAsync({
      id,
      method: "approvePendingDeveloper",
    });
    callback(res);
  };

  const reject = async () => {
    if (isPending) {
      return;
    }
    const res = await mutateAsync({
      id,
      method: "rejectPendingDeveloper",
    });
    callback(res);
  };

  return (
    <>
      {_status === "pending" && (
        <>
          <Button
            size={"sm"}
            onClick={approve}
            colorScheme="green"
            bg="green.500"
          >
            Approve
          </Button>
          <Button
            size={"sm"}
            onClick={reject}
            colorScheme="red"
            bg="red.500"
            _hover={{
              bg: "red.300",
            }}
            ml={2}
          >
            Reject
          </Button>
        </>
      )}
      {_status !== "pending" && "-"}
      {isPending && <Spinner size={"sm"} ml={2} />}
    </>
  );
};
export const ViewPendingRequest: React.FC = () => {
  const { data, isLoading } = usePedningDevelopers();
  console.log(data);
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
              <Th>Description</Th>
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
                    <Td>
                      <Box maxW={200} whiteSpace={"pre-wrap"}>
                        <Tooltip
                          label={developer.description}
                          isDisabled={developer.description.length <= 15}
                        >
                          {trim(developer.description, 15)}
                        </Tooltip>
                      </Box>
                    </Td>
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
