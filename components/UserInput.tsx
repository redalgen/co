import React from "react";
import { Box, Text } from "ink";
import TextInput from "ink-text-input";
import { THEME } from "../constants";

interface UserInputProps {
  query: string;
  setQuery: (query: string) => void;
  onSubmit: () => void;
  isProcessing: boolean;
}

export const UserInput: React.FC<UserInputProps> = ({
  query,
  setQuery,
  onSubmit,
  isProcessing,
}) => (
  <Box>
    <Text color={THEME.primary}>&gt; </Text>
    <TextInput
      value={query}
      onChange={setQuery}
      onSubmit={onSubmit}
      placeholder="Ask a coding question..."
      focus={!isProcessing}
    />
  </Box>
);
