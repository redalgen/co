import { useState, useEffect } from "react";
import { useApp } from "ink";
import { WELCOME_MESSAGE } from "../constants";
import OpenAI from "openai";

const apiKey = process.env.AI_API_KEY;
const baseURL = process.env.AI_BASE_URL;
const defaultModel = process.env.AI_MODEL;
const openai = apiKey
  ? new OpenAI({ apiKey, baseURL: baseURL || undefined })
  : null;

const fetchCodeAssistance = async (query: string): Promise<string> => {
  if (!openai) {
    return "⚠️ Configure OPENAI_API_KEY in your environment (.env) to enable the AI.";
  }

  try {
    const completion = await openai.chat.completions.create({
      model: defaultModel,
      messages: [
        {
          role: "system",
          content:
            "You are a CLI programming assistant. Respond concisely, with good formatting and code examples when appropriate.",
        },
        { role: "user", content: query },
      ],
      temperature: 0.2,
    });

    const content = completion.choices?.[0]?.message?.content;
    return (
      content ||
      "No received content from the model. Please check your configuration."
    );
  } catch (error: any) {
    return `❌ Error: ${error?.message || String(error)}`;
  }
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

    try {
      const apiResult = await fetchCodeAssistance(trimmedQuery);
      setResult(apiResult);
    } catch (e: any) {
      setResult(`❌ Error: ${e?.message || String(e)}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    query,
    setQuery,
    isProcessing,
    result,
    handleSubmit,
  };
};
