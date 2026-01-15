import readline from "readline";
import MissingNumberService from "./services/MissingNumberService.js";
import SumStrategy from "./services/SumStrategy.js";
import ArrayValidator from "./validators/ArrayValidator.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const service = new MissingNumberService(
  new SumStrategy(),
  new ArrayValidator()
);

rl.question("Enter numbers separated by space: ", (input) => {
  try {
    const nums = input.split(" ").map(Number);
    const missing = service.find(nums);
    console.log(`Missing Number: ${missing}`);
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    rl.close();
  }
});
