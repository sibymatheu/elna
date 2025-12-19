import { Flex } from '@chakra-ui/react';

export const BringAi: React.FC<{ header?: boolean }> = ({ header }) => {
  return (
    <Flex direction={'column'}>
      <Flex
        fontWeight={'bolder'}
        color={'theme.green.500'}
        lineHeight={'18px'}
        fontSize={header ? 15 : '18px'}
      >
        Bring your Ai to Life
      </Flex>
      <Flex fontSize={header ? 12 : ''} lineHeight={'18px'}>
        with simple no-code steps
      </Flex>
    </Flex>
  );
};
