import React from "react";
import { Box, Text } from "ink";
import { THEME } from "../constants";

interface ResultProps {
  content: string;
}

export const Result: React.FC<ResultProps> = ({ content }) => (
  <Box flexDirection="column" marginY={1}>
    <Text>{content}</Text>
  </Box>
);
