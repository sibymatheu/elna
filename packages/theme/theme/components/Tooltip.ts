import { defineStyleConfig } from '@chakra-ui/react';

const primary = {
  bg: '#000',
  borderRadius: 10,
  p: 2,
  color: 'gray.100',
  fontSize: 13,
};

export const Tooltip = defineStyleConfig({
  variants: { primary },
  defaultProps: {
    variant: 'primary',
  },
});
