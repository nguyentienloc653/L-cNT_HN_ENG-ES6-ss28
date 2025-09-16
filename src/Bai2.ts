type CallBackV2 = () => void;

const delayedCallback = (
  callback: CallBackV2,
  delay: number
): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      callback();
      resolve();
    }, delay);
  });
};

const printMessage: CallBackV2 = (): void => {
  console.log(" Callback is called after 2 seconds!");
};

const run = async (): Promise<void> => {
  console.log("🚀 Start ...");
  await delayedCallback(printMessage, 2000);
  console.log("🏁 Finish ....");
};

run();
