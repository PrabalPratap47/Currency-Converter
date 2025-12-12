import { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currency) return;
    setLoading(true);
    setError(null);

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((res) => {
        // The JSON structure is like { "<base>": { ...rates }, "date": "..."}
        // If the base key exists, use it; otherwise try to use the whole response.
        const rates = res[currency] ?? res;
        setData(rates || {});
      })
      .catch((err) => {
        console.error("Failed to load currency data:", err);
        setError(err);
        setData({});
      })
      .finally(() => setLoading(false));
  }, [currency]);

  return { rates: data, loading, error };
}

export default useCurrencyInfo;
