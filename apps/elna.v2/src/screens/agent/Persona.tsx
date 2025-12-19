import { Box, Textarea } from "@chakra-ui/react";
import { AgentName } from "./Name";
import { AvatarSelection } from "./Avatar";
import { FieldWrapper } from "../../components/FieldWrapper/FieldWrapper";
import { LuNotebookPen } from "react-icons/lu";
import { InputWrapper } from "../../components/InputWrapper/InputWrapper";
import { AiOutlineMessage } from "react-icons/ai";
import { MdOutlineBookmarks } from "react-icons/md";
import { Visibility } from "./Visibility";
import { useFormContext } from "react-hook-form";

export const Persona: React.FC = () => {
  const { register } = useFormContext();

  return (
    <Box w="100%">
      <Box w="100%" mb={8}>
        <AgentName />
      </Box>
      <Box w="100%" mb={8} mt={5}>
        <AvatarSelection />
      </Box>
      <Box w="100%" mb={8} mt={5}>
        <FieldWrapper
          id="bio"
          icon={LuNotebookPen}
          label="Biography"
          description="This is the Prompt. Tell your agent how to speak, its personality, backstory, interests and boundaries."
        >
          <InputWrapper name="biography">
            <Textarea
              id="bio"
              placeholder="Enter Agent Biography"
              {...register("biography", {
                required: {
                  value: true,
                  message: "Biography is required",
                },
                minLength: {
                  value: 20,
                  message: `Biography should have minimum 30 charecters`,
                },
              })}
            />
          </InputWrapper>
        </FieldWrapper>
      </Box>
      <Box w="100%" mb={8}>
        <FieldWrapper
          icon={AiOutlineMessage}
          label="Greeting"
          id="greeting"
          description="Create a greeting for your agent that will introduce them to the user and set the tone for the conversation."
        >
          <InputWrapper name="greeting">
            <Textarea
              id="greeting"
              placeholder="Enter greeting message"
              {...register("greeting", {
                required: {
                  value: true,
                  message: "Greeting is required",
                },
                minLength: {
                  value: 20,
                  message: `Greeting should have minimum 20 charecters`,
                },
              })}
            />
          </InputWrapper>
        </FieldWrapper>
      </Box>
      <Box w="100%" mb={8}>
        <FieldWrapper
          icon={MdOutlineBookmarks}
          label="Description"
          id="desc"
          description="Write this in a way that gives the audience a glimpse of your agent's purpose."
        >
          <InputWrapper name="description">
            <Textarea
              id="desc"
              placeholder="Enter description"
              {...register("description", {
                required: {
                  value: true,
                  message: "Description is required",
                },
              })}
            />
          </InputWrapper>
        </FieldWrapper>
      </Box>
      <Box w="100%">
        <Visibility />
      </Box>
    </Box>
  );
};
