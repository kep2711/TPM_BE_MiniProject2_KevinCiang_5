
export const simulateAsync = (delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Menu berhasil dimuat.");
    }, delay);
  });
};
