import { useEffect, useState } from 'react';

// Renvoie "value" seulement après "delayMs" sans changement (recherche pendant la frappe).
export function useDebounce<T>(value: T, delayMs = 400): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    // Nettoyage : chaque nouvelle frappe annule le timer précédent.
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
