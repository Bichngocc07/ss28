
type Callback = () => void;


const task1 = (callback: Callback): void => {
  setTimeout(() => {
    console.log("Task 1 duoc thuc thi");
    callback();
  }, 1000);
};


const task2 = (callback: Callback): void => {
  setTimeout(() => {
    console.log("Task 2 duoc thuc thi");
    callback();
  }, 1500);
};

const task3 = (callback: Callback): void => {
  setTimeout(() => {
    console.log("Task 3 duoc thuc thi! Hoan thanh");
    callback();
  }, 2000);
};


task1(() => {
  task2(() => {
    task3(() => {
      console.log("Tat ca cac task da hoan thanh!");
    });
  });
});
