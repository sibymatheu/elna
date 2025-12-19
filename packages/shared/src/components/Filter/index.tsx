import { Flex, Icon, Input, type BoxProps } from "@chakra-ui/react";
import debounce from "lodash/debounce";
import { LiaSearchSolid } from "react-icons/lia";
import isFunction from "lodash/isFunction";
import { SelectBox } from "../Select";
import { type GetWizardOptions, type Option } from "@core/types";
import { SORT_OPTIONS, FILTER_OPTIONS } from "../../const/";
import { useCallback, useState, useTransition } from "react";

export const Filter: React.FC<
  {
    applyFilter?: (arg: Partial<GetWizardOptions>) => void;
    sortName?: string;
    filterName?: string;
  } & BoxProps
> = ({
  applyFilter,
  sortName = "sortBy",
  filterName = "filterBy",
  ...props
}) => {
  const [, startTransition] = useTransition();
  const [filter, set] = useState<{
    query: string;
    filterBy: Option;
    sortBy: Option;
  }>({
    sortBy: SORT_OPTIONS[0],
    filterBy: FILTER_OPTIONS[0],
    query: "",
  });
  const debouncedFilter = useCallback(
    debounce((value: string) => {
      if (isFunction(applyFilter)) {
        applyFilter({ query: value });
      }
    }, 400),
    [applyFilter]
  );

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ?? "";
    debouncedFilter.cancel();
    debouncedFilter(value);
  };

  const onSelectChangeHandler = (value: Option, name: string) => {
    if (isFunction(applyFilter)) {
      set((prev) => ({
        ...prev,
        [name]: value,
      }));
      startTransition(() => {
        const filterObj = { [name]: value.value };
        applyFilter(filterObj);
      });
    }
  };

  return (
    <Flex justifyContent={"flex-end"} flex={"auto"} gap={2} {...props}>
      <Flex position={"relative"}>
        <Input
          pr="45px"
          type="text"
          placeholder="Search"
          onChange={onChangeHandler}
          position={"relative"}
          zIndex={1}
          variant={"outlined"}
        />
        <Flex
          w="40px"
          position={"absolute"}
          right={0}
          top={0}
          bottom={0}
          justifyContent={"center"}
          alignItems={"center"}
          cursor={"pointer"}
          zIndex={0}
        >
          <Icon as={LiaSearchSolid} />
        </Flex>
      </Flex>
      <Flex>
        <SelectBox
          onChange={onSelectChangeHandler}
          name={filterName}
          options={FILTER_OPTIONS}
          value={filter.filterBy}
        ></SelectBox>
      </Flex>
      <Flex>
        <Flex>
          <SelectBox
            onChange={onSelectChangeHandler}
            name={sortName}
            value={filter.sortBy}
            options={SORT_OPTIONS}
          ></SelectBox>
        </Flex>
      </Flex>
    </Flex>
  );
};
