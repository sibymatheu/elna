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
  usePedningTools,
  useToast,
  useToolStatus,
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

  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { mutateAsync, isPending } = useToolStatus(id);

  const callback = (res: any) => {
    if (res && typeof res === "string") {
      showToast({
        title: "",
        message: res,
      });
    }
    queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_TOOLS_LIST] });
  };
  const approve = async () => {
    if (isPending) {
      return;
    }
    const res = await mutateAsync(!0);
    callback(res);
  };

  const reject = async () => {
    if (isPending) {
      return;
    }
    const res = await mutateAsync(!1);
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
export const ToolsRequest: React.FC = () => {
  const { data, isLoading } = usePedningTools();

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
              <Th>Name</Th>
              <Th>Description</Th>
              <Th>Category</Th>
              <Th>URL</Th>
              <Th>Address</Th>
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
              data.map((tool) => {
                return (
                  <Tr key={tool.id}>
                    <Td>{tool.name}</Td>
                    <Td>
                      <Box maxW={200} whiteSpace={"pre-wrap"}>
                        <Tooltip
                          label={tool.description}
                          isDisabled={tool.description.length <= 15}
                        >
                          {trim(tool.description, 15)}
                        </Tooltip>
                      </Box>
                    </Td>
                    <Td>{tool.category}</Td>
                    <Td>
                      <Link target="_blank" href={tool.projectUrl}>
                        {tool.projectUrl}
                      </Link>
                    </Td>
                    <Td>
                      <Link
                        as={TanstackLink}
                        to={`/profile/${tool.principal.toString()}`}
                      >
                        {shortenPrincipalId(tool.principal.toString())}
                      </Link>
                    </Td>
                    <Td>{getVisibility(tool.status)}</Td>
                    <Td>
                      <ActionButton
                        status={getVisibility(tool.status) as string}
                        id={tool.id}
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
