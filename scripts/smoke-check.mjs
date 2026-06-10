// Temporary smoke-test helper: inspect then delete the smoketest-claude-* docs.
import { CosmosClient } from "@azure/cosmos";
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")];
    })
);

const client = new CosmosClient({ endpoint: env.COSMOS_ENDPOINT, key: env.COSMOS_KEY });
const container = client
  .database(env.COSMOS_DATABASE || "waitlist-db")
  .container("waitlist");

const { resources } = await container.items
  .query({
    query: "SELECT * FROM c WHERE STARTSWITH(c.email, 'smoketest-claude')",
    parameters: [],
  })
  .fetchAll();

for (const doc of resources) {
  console.log(
    JSON.stringify(
      {
        email: doc.email,
        name: doc.name,
        company: doc.company,
        revenue: doc.revenue,
        reason: doc.reason,
        tried: doc.tried,
        status: doc.status,
        lastStep: doc.lastStep,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      },
      null,
      2
    )
  );
  await container.item(doc.id, doc.email).delete();
  console.log(`deleted ${doc.email}`);
}
console.log(`total: ${resources.length}`);
