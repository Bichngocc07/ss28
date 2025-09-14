
type Callback = (element: number) => void;


const processArray = (arr: number[], callback: Callback): void => {
  arr.forEach((element, index) => {
    setTimeout(() => {
      callback(element);
    }, index * 1000); 
  });
};


const numbers: number[] = [1, 2, 3, 4, 5];

processArray(numbers, (element) => {
  console.log("Phan tu thu:", element);
});
