import { useCallback, useEffect, useRef, useState } from "react";

const useFetch = (route, onReceived) => {
  if (route.includes("api/")) {
    throw new Error(
      "when using the useFetch hook, the route should not include the /api/ part"
    );
  }

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const controllerRef = useRef(null);
  const onReceivedRef = useRef(onReceived);
  const mountedRef = useRef(true);

  useEffect(() => {
    onReceivedRef.current = onReceived;
  }, [onReceived]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      controllerRef.current?.abort();
    };
  }, []);

  const cancelFetch = useCallback(() => {
    controllerRef.current?.abort();
  }, []);

  const performFetch = useCallback(
    (options = {}) => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      setError(null);
      setIsLoading(true);

      const url = `/api${route}`;
      const baseOptions = {
        method: "GET",
        headers: { "content-type": "application/json" },
      };

      (async () => {
        try {
          const res = await fetch(url, {
            ...baseOptions,
            ...options,
            signal: controller.signal,
          });

          const text = await res.text();
          let jsonResult = null;
          try {
            jsonResult = text ? JSON.parse(text) : null;
          } catch {
            jsonResult = null;
          }

          if (!res.ok) {
            throw new Error(
              jsonResult?.msg || `Fetch for ${url} failed (${res.status})`
            );
          }

          if (jsonResult?.success === true) {
            if (mountedRef.current) onReceivedRef.current?.(jsonResult);
          } else {
            throw new Error(
              jsonResult?.msg || `Unexpected API response from ${url}`
            );
          }
        } catch (err) {
          if (err?.name === "AbortError") return;
          if (mountedRef.current) setError(err);
        } finally {
          if (mountedRef.current && controllerRef.current === controller) {
            setIsLoading(false);
          }
        }
      })();
    },
    [route]
  );

  return { isLoading, error, performFetch, cancelFetch };
};

export default useFetch;
