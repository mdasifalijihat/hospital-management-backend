import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import type { Contract } from "./contract.d";
import contractJson from "./contract.json" with { type: "json" };

// The emitted JSON omits defaults that are explicit in the generated Contract type.
export const db = postgres<Contract>({
  contract: contractJson as unknown as Contract,
  url: process.env["DATABASE_URL"]!,
});
