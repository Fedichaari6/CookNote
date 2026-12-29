// Renvoie une Promise résolue après "ms" millisecondes.
export const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
