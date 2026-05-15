import { useState, useCallback } from "react";
import { generateContent, getHistory } from "../api/generationApi";

export function useGenerations() {
  const [generations, setGenerations] = useState(() => {
    const saved = sessionStorage.getItem("last_generations");
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // eslint-disable-next-line no-unused-vars
  const [remaining, setRemaining] = useState(null);

  const generate = useCallback(async (data) => {
    setLoading(true);
    setError(null);

    try {
      const res = await generateContent(data);

      // backward compatibility with backend response
      const result = res.data.outputs || res.data.proposals;

      setGenerations(result);

      if (res.data.remaining !== null) {
        setRemaining(res.data.remaining);
      }

      sessionStorage.setItem("last_generations", JSON.stringify(result));

      return result;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    setLoading(true);

    try {
      const res = await getHistory();
      setHistory(res.data);
    } catch {
      setError("Failed to load history.");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    generations,
    history,
    loading,
    error,
    generate,
    fetchHistory,
  };
}
