import {
  Box,
  Button,
  Flex,
  Input,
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

import { InputWrapper } from "../../../components/InputWrapper/InputWrapper";
import { useForm, FormProvider, type SubmitHandler } from "react-hook-form";
import { FieldWrapper } from "../../../components/FieldWrapper/FieldWrapper";
import { FcAddressBook } from "react-icons/fc";
import {
  CoveredLoader,
  useAdminActionByName,
  useToast,
  useWhiteListedUsers,
} from "@core/shared";
import { Link as TanstackLink } from "@tanstack/react-router";
import { Principal } from "@dfinity/principal";
import { useQueryClient } from "@tanstack/react-query";
import { QueryKeys } from "@core/types";

const ActionButton: React.FC<{ id: string }> = ({ id }) => {
  const { mutateAsync, isPending } = useAdminActionByName();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const { refetch } = useWhiteListedUsers();
  const onDelete = async () => {
    const res = mutateAsync({
      actionName: "removeWhitelistedUser",
      args: Principal.fromText(id),
    });
    if (res && typeof res === "string") {
      showToast({
        title: "",
        message: res,
      });
    }
    queryClient.invalidateQueries({ queryKey: [QueryKeys.WHITE_LISTED_USERS] });
    refetch();
  };
  return (
    <Button
      bg={"red.500"}
      onClick={onDelete}
      _hover={{
        bg: "red.300",
      }}
      size={"sm"}
    >
      Delete {isPending && <Spinner size={"sm"} color="#fff" ml={2} />}
    </Button>
  );
};
export const WhiteListedUsers: React.FC = () => {
  const methods = useForm<{ id: string }>({
    mode: "all",
    reValidateMode: "onSubmit",
    shouldFocusError: true,
    defaultValues: { id: "" },
  });
  const { mutateAsync, isPending } = useAdminActionByName();
  const { data, isLoading, refetch } = useWhiteListedUsers();
  const onSubmitHandler: SubmitHandler<{ id: string }> = async ({ id }) => {
    if (isPending) return;
    await mutateAsync({
      actionName: "whitelistUser",
      args: Principal.fromText(id),
    });
    refetch();
    methods.reset({ id: "" });
  };

  return (
    <Box w="100%" p={15}>
      <Box w={"100%"}>
        <Flex direction={"column"}>
          <Flex flex={"auto"} minW={550}>
            <Flex p={15} bg="theme.background" borderRadius={15} w="100%">
              <FormProvider {...methods}>
                <Flex
                  direction={"column"}
                  as="form"
                  w="100%"
                  onSubmit={methods.handleSubmit(onSubmitHandler)}
                >
                  <Flex w="100%">
                    <FieldWrapper
                      label="User Address"
                      icon={FcAddressBook}
                      id="address"
                    >
                      <InputWrapper name="id">
                        <Input
                          w="100%"
                          placeholder="Address"
                          id="address"
                          {...methods.register("id", {
                            required: "Address is required",
                          })}
                        />
                      </InputWrapper>
                    </FieldWrapper>
                  </Flex>
                  <Flex justifyContent={"flex-end"} mt={3}>
                    <Button size={"sm"} type="submit">
                      Submit
                      {isPending && <Spinner size={"sm"} ml={2} />}
                    </Button>
                  </Flex>
                </Flex>
              </FormProvider>
            </Flex>
          </Flex>

          <Flex data-right>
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
                    <Td>Whitelisted users</Td>
                    <Td></Td>
                  </Tr>
                </Thead>
                <Tbody>
                  {isLoading && (
                    <Tr>
                      <Td colSpan={5}>
                        <CoveredLoader w={"100%"} />
                      </Td>
                    </Tr>
                  )}
                  {data &&
                    data.length > 0 &&
                    data.map((user) => {
                      return (
                        <Tr key={user.toString()}>
                          <Td>
                            <Link
                              as={TanstackLink}
                              to={`/profile/${user.toString()}`}
                            >
                              {user.toString()}
                            </Link>
                          </Td>
                          <Td>
                            <ActionButton id={user.toString()}></ActionButton>
                          </Td>
                        </Tr>
                      );
                    })}
                </Tbody>
              </Table>
            </TableContainer>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
};
