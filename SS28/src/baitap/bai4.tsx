
type Callback = (num: number) => void;


const displayNumbers = (callback: Callback, delay: number): void => {
  let count: number = 1;

  setInterval(() => {
    callback(count);
    count++;
  }, delay);
};


displayNumbers((num) => {
  console.log("So thu tu:", num);
}, 1000); 
