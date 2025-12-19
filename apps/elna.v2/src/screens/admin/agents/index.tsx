import {
  Box,
  Flex,
  Icon,
  Link,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { CoveredLoader, useWizards } from "@core/shared";
import { WizardSortOptions } from "@core/types";
import { getVisibility, shortenPrincipalId } from "@core/utils";
import { Link as TanstackLink } from "@tanstack/react-router";
import { BiMessage } from "react-icons/bi";
import { MdEdit } from "react-icons/md";

import { TbExternalLink } from "react-icons/tb";
export const ViewAllAgents: React.FC = () => {
  const { data, isLoading } = useWizards(
    {
      sortBy: WizardSortOptions.createAt,
      usePlaceholderData: !1,
    },
    -1
  );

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
              <Th>ID</Th>
              <Th>Principal</Th>
              <Th>Status</Th>
              <Th>Analytics</Th>
            </Tr>
          </Thead>
          <Tbody>
            {isLoading && (
              <Tr>
                <Td colSpan={4}>
                  <CoveredLoader />
                </Td>
              </Tr>
            )}
            {data &&
              data.length > 0 &&
              data.map((wizard) => {
                return (
                  <Tr key={wizard.id}>
                    <Td>
                      <Flex direction={"column"}>
                        <Flex fontWeight={"bold"} fontSize={15}>
                          {wizard.name}
                        </Flex>
                        <Flex opacity={0.6} mt={1} fontSize={12}>
                          <Link
                            as={TanstackLink}
                            to={`/chat/${wizard.id}`}
                            justifyContent={"center"}
                            alignItems={"center"}
                            display={"inline-flex"}
                          >
                            {shortenPrincipalId(wizard.id)}
                            <Icon as={TbExternalLink} ml={1} />
                          </Link>
                        </Flex>
                      </Flex>
                    </Td>

                    <Td>
                      <Link as={TanstackLink} to={`/profile/${wizard.userId}`}>
                        {shortenPrincipalId(wizard.userId)}
                      </Link>
                    </Td>
                    <Td>{getVisibility(wizard.visibility)}</Td>
                    <Td color={!wizard.isPublished ? "red.500" : "green.200"}>
                      {wizard.isPublished ? "Published" : "Unpublished"}
                    </Td>
                    <Td>
                      <Flex direction={"column"} w="100%">
                        <Flex w="100%">
                          <Flex
                            flex={"auto"}
                            justifyContent={"center"}
                            alignItems={"center"}
                          >
                            <Icon as={BiMessage} />
                          </Flex>
                          <Flex
                            flex={"auto"}
                            justifyContent={"center"}
                            alignItems={"center"}
                          >
                            <Icon as={MdEdit} />
                          </Flex>
                        </Flex>
                        <Flex direction={"row"} gap={1} mt={2}>
                          <Flex
                            flex={"auto"}
                            justifyContent={"center"}
                            alignItems={"center"}
                          >
                            {wizard.messagesReplied ?? 0}
                          </Flex>
                          <Flex
                            flex={"auto"}
                            justifyContent={"center"}
                            alignItems={"center"}
                          >
                            {wizard.modificationCount ?? 0}
                          </Flex>
                        </Flex>
                      </Flex>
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
