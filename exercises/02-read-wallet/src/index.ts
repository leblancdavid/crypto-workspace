import "dotenv/config";
import { BlockfrostProvider } from "@meshsdk/core";

type AssetAmount = {
  unit: string;
  quantity: string;
};

type UtxoSummary = {
  txHash: string;
  outputIndex: number;
  lovelace: bigint;
  assets: AssetAmount[];
};

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function lovelaceToAda(quantity: string): string {
  const lovelace = BigInt(quantity);
  const whole = lovelace / 1_000_000n;
  const fraction = lovelace % 1_000_000n;

  return `${whole}.${fraction.toString().padStart(6, "0")}`;
}

function summarizeAssets(assets: AssetAmount[]): string[] {
  return assets.map(({ unit, quantity }) => {
    if (unit === "lovelace") {
      return `ADA: ${lovelaceToAda(quantity)} (${quantity} lovelace)`;
    }

    return `${unit}: ${quantity}`;
  });
}

function getLovelaceAmount(assets: AssetAmount[]): bigint {
  const lovelaceAsset = assets.find((asset) => asset.unit === "lovelace");
  return BigInt(lovelaceAsset?.quantity ?? "0");
}

async function main(): Promise<void> {
  const apiKey = getRequiredEnv("BLOCKFROST_API_KEY");
  const address = getRequiredEnv("CARDANO_ADDRESS");
  const provider = new BlockfrostProvider(apiKey);
  const utxos = await provider.fetchAddressUTxOs(address);
  const utxoSummaries: UtxoSummary[] = [];

  console.log(`Address: ${address}`);
  console.log(`UTxO count: ${utxos.length}`);

  if (utxos.length === 0) {
    console.log("This address has no UTxOs.");
    return;
  }

  const totals = new Map<string, bigint>();

  for (const [index, utxo] of utxos.entries()) {
    const lovelace = getLovelaceAmount(utxo.output.amount);

    utxoSummaries.push({
      txHash: utxo.input.txHash,
      outputIndex: utxo.input.outputIndex,
      lovelace,
      assets: utxo.output.amount,
    });

    console.log(`\nUTxO ${index + 1}`);
    console.log(`Tx hash: ${utxo.input.txHash}`);
    console.log(`Output index: ${utxo.input.outputIndex}`);

    for (const amount of utxo.output.amount) {
      const current = totals.get(amount.unit) ?? 0n;
      totals.set(amount.unit, current + BigInt(amount.quantity));
    }

    for (const line of summarizeAssets(utxo.output.amount)) {
      console.log(`  ${line}`);
    }
  }

  console.log("\nTotal balance across all UTxOs:");

  for (const [unit, quantity] of totals.entries()) {
    if (unit === "lovelace") {
      console.log(`- ADA: ${lovelaceToAda(quantity.toString())} (${quantity.toString()} lovelace)`);
      continue;
    }

    console.log(`- ${unit}: ${quantity.toString()}`);
  }

  const nonAdaAssets = Array.from(totals.entries()).filter(([unit]) => unit !== "lovelace");
  const sortedByAda = [...utxoSummaries].sort((left, right) => {
    if (left.lovelace === right.lovelace) {
      return 0;
    }

    return left.lovelace > right.lovelace ? -1 : 1;
  });

  console.log("\nExercise answers:");
  console.log(`1. UTxO count: ${utxos.length}`);
  console.log(`2. Total ADA: ${lovelaceToAda((totals.get("lovelace") ?? 0n).toString())}`);

  if (nonAdaAssets.length === 0) {
    console.log("3. Non-ADA assets: none");
  } else {
    console.log("3. Non-ADA assets:");

    for (const [unit, quantity] of nonAdaAssets) {
      console.log(`   - ${unit}: ${quantity.toString()}`);
    }
  }

  console.log("4. Likely wallet input choice:");

  for (const utxo of sortedByAda.slice(0, 3)) {
    const assetCount = utxo.assets.filter((asset) => asset.unit !== "lovelace").length;
    const assetHint = assetCount > 0 ? `, plus ${assetCount} non-ADA asset entries` : "";
    console.log(
      `   - ${utxo.txHash}#${utxo.outputIndex}: ${lovelaceToAda(utxo.lovelace.toString())} ADA${assetHint}`,
    );
  }

  console.log("\nStudy prompt:");
  console.log("A future payment transaction would consume one or more of these UTxOs as inputs and likely create a change output back to the sender.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
