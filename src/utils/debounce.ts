export const debounce = (fn, timeout) => {
  let timer;
  return function (...args) {
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), timeout);
  };
};
