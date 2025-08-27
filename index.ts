import React, { useState } from "react";
import { render, Text, Box, Newline } from "ink";
import TextInput from "ink-text-input";
import Spinner from "ink-spinner";

interface AppProps {}

const App: React.FC<AppProps> = () => {
  const [query, setQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState("");

  const handleSubmit = async () => {
    if (!query.trim()) return;

    setIsProcessing(true);
    setResult("");

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const processedResult = `Processed: ${query.toUpperCase()}`;

    setResult(processedResult);
    setIsProcessing(false);
  };

  return React.createElement(
    Box,
    { flexDirection: "column", padding: 1 },
    React.createElement(
      Box,
      { marginBottom: 1 },
      React.createElement(Text, { bold: true, color: "green" }, "co"),
      React.createElement(Text, null, " - A coding assistant in your terminal")
    ),
    React.createElement(
      Box,
      { marginBottom: 1 },
      React.createElement(Text, null, "Enter your code query: "),
      React.createElement(TextInput, {
        value: query,
        onChange: setQuery,
        onSubmit: handleSubmit,
        placeholder: "Type your code question or command...",
      })
    ),
    isProcessing &&
      React.createElement(
        Box,
        null,
        React.createElement(
          Text,
          { color: "cyan" },
          React.createElement(Spinner, { type: "dots" }),
          " Processing..."
        )
      ),
    result &&
      React.createElement(
        Box,
        {
          borderStyle: "round",
          borderColor: "cyan",
          padding: 1,
          marginTop: 1,
        },
        React.createElement(Text, { bold: true }, "Result:"),
        React.createElement(Newline, null),
        React.createElement(Text, null, result)
      ),
    React.createElement(
      Box,
      { marginTop: 1 },
      React.createElement(
        Text,
        { color: "gray" },
        "Press Enter to submit, Ctrl+C to exit"
      )
    )
  );
};

render(React.createElement(App, null));
