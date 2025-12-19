import { Flex, Skeleton } from "@chakra-ui/react";

const config = [
  {
    fadeDuration: 0.5,
    speed: 0.6,
  },
  {
    fadeDuration: 0.5,
    speed: 0.8,
  },
  {
    fadeDuration: 0.5,
    speed: 1,
  },
];
export const ChatSpinner: React.FC = () => {
  return (
    <Flex gap={1} alignItems={"center"} py={2}>
      {config.map((item, index) => {
        return (
          <Skeleton
            key={index}
            boxSize={"5px"}
            borderRadius={"50%"}
            bg="theme.background"
            startColor="theme.background"
            fadeDuration={item.fadeDuration}
            speed={item.speed}
          ></Skeleton>
        );
      })}
    </Flex>
  );
};
