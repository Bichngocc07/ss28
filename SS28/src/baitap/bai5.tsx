
type Callback = (result: boolean) => void;


const checkCondition = (condition: boolean, callback: Callback): void => {
  setTimeout(() => {
    callback(condition);
  }, 1000); 
};


const display: Callback = (result: boolean) => {
  console.log("Dieu kien tra ve:", result);
};


checkCondition(true, display);  
checkCondition(false, display);  