import { Box } from "@chakra-ui/react";

export const Background: React.FC = () => {
  return (
    <>
      <Box
        position={"fixed"}
        top={0}
        h={"250px"}
        right={0}
        left={0}
        w="100%"
        backgroundSize={400}
        backgroundImage={`url(https://img.freepik.com/free-vector/colorful-people-pattern-with-hand-drawn-style_23-2147856625.jpg?semt=ais_hybrid&w=740)`}
      />

      <Box
        position={"absolute"}
        top={"250px"}
        bottom={0}
        right={0}
        left={0}
        w="100%"
        bg="theme.background "
        _after={{
          content: "''",
          position: "absolute",
          bottom: "100%",
          height: "250px",

          display: "block",
          bgGradient: "linear(to-b, rgba(0,0,0,.91),theme.background )",
          right: 0,
          left: 0,
        }}
      />
    </>
  );
};
