import React from "react";
import { render, Box } from "ink";
import { useAssistant } from "./hooks/useAssistant";
import { UserInput } from "./components/UserInput";
import { Processing } from "./components/Processing";
import { Result } from "./components/Result";

const App: React.FC = () => {
  const {
    query,
    setQuery,
    isProcessing,
    result,
    handleSubmit,
  } = useAssistant();

  const shouldShowResult = result && !isProcessing;

  return (
    <Box flexDirection="column" paddingX={1}>
      <UserInput
        query={query}
        setQuery={setQuery}
        onSubmit={handleSubmit}
        isProcessing={isProcessing}
      />

      {isProcessing && <Processing />}

      {shouldShowResult && <Result content={result} />}
    </Box>
  );
};

render(<App />);
