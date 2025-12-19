import { MdLockPerson } from "react-icons/md";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { chakra, Flex, Radio, RadioGroup } from "@chakra-ui/react";
import { VISIBILITY_OPTIONS } from "../../const/visibility";
import { useFormContext } from "react-hook-form";
import { type WizardFormInputs } from "@core/types";

export const Visibility: React.FC = () => {
  const { getValues, register } = useFormContext<WizardFormInputs>();
  const value = getValues()["visibility"];
  return (
    <FieldWrapper icon={MdLockPerson} label="Visibility" id="visibility">
      <RadioGroup flexDirection={"column"} value={value} id="visibility">
        {VISIBILITY_OPTIONS.map((option) => {
          return (
            <Flex mb={2} key={option.name}>
              <Radio
                colorScheme="green"
                value={option.value}
                {...register("visibility")}
              >
                <chakra.span fontWeight={"bold"} mr={2}>
                  {option.name}
                </chakra.span>
                <chakra.span opacity={0.8}>{option.desc}</chakra.span>
              </Radio>
            </Flex>
          );
        })}
      </RadioGroup>
    </FieldWrapper>
  );
};
