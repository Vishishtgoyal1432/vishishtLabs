import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const password = await rl.question("Enter your admin password: ");
const hash = await bcrypt.hash(password, 12);

console.log("\nYour password hash:\n", hash);
rl.close();