import React from "react";
import { Box, Text } from "ink";
import Spinner from "ink-spinner";
import { THEME } from "../constants";

export const Processing: React.FC = () => (
  <Box marginY={1}>
    <Text color={THEME.secondary}>
      <Spinner type="dots" /> Thinking...
    </Text>
  </Box>
);
