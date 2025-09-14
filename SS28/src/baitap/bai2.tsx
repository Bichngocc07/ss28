type Callback = () => void;


const delayedCallback = (callback: Callback, delay: number): void => {
  setTimeout(callback, delay);
};

delayedCallback(() => {
  console.log("Hello sau 2 giay!");
}, 2000);