import { useState, useEffect } from "react";
import { useApp } from "ink";
import { WELCOME_MESSAGE } from "../constants";

const fetchCodeAssistance = async (query: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return `💡 Response to: "${query}"`;
};

export const useAssistant = () => {
  const [query, setQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState("");
  const { exit } = useApp();

  useEffect(() => {
    setResult(WELCOME_MESSAGE);
  }, []);

  const handleSubmit = async () => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    setQuery("");
    setIsProcessing(true);
    setResult("");

    const apiResult = await fetchCodeAssistance(trimmedQuery);
    setResult(apiResult);
    setIsProcessing(false);
  };

  return {
    query,
    setQuery,
    isProcessing,
    result,
    handleSubmit,
  };
};
