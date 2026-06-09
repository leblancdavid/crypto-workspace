import "dotenv/config";
import { BlockfrostProvider, MeshTxBuilder } from "@meshsdk/core";

type AssetAmount = {
  unit: string;
  quantity: string;
};

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function lovelaceToAda(quantity: string | bigint): string {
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

function selectInputs(
  utxos: { input: { txHash: string; outputIndex: number }; output: { amount: AssetAmount[]; address: string } }[],
  neededLovelace: bigint,
): {
  selected: typeof utxos;
  totalLovelace: bigint;
} {
  const sorted = [...utxos].sort((a, b) => {
    const aLovelace = getLovelaceAmount(a.output.amount);
    const bLovelace = getLovelaceAmount(b.output.amount);
    if (aLovelace === bLovelace) return 0;
    return aLovelace > bLovelace ? -1 : 1;
  });

  let accumulated = 0n;
  const selected: typeof utxos = [];

  for (const utxo of sorted) {
    selected.push(utxo);
    accumulated += getLovelaceAmount(utxo.output.amount);
    if (accumulated >= neededLovelace) break;
  }

  return { selected, totalLovelace: accumulated };
}

async function main(): Promise<void> {
  const apiKey = getRequiredEnv("BLOCKFROST_API_KEY");
  const network = process.env["CARDANO_NETWORK"] ?? "preprod";
  const address = getRequiredEnv("CARDANO_ADDRESS");
  const recipient = getRequiredEnv("RECIPIENT_ADDRESS");
  const sendAda = process.env["SEND_ADA"] ?? "25";

  const sendLovelace = BigInt(parseFloat(sendAda) * 1_000_000);
  const provider = new BlockfrostProvider(apiKey);
  const utxos = await provider.fetchAddressUTxOs(address);

  console.log(`Network: ${network}`);
  console.log(`Sender address: ${address}`);
  console.log(`Recipient address: ${recipient}`);
  console.log(`Requested amount: ${sendAda} ADA (${sendLovelace.toString()} lovelace)`);
  console.log(`Available UTxOs: ${utxos.length}`);

  if (utxos.length === 0) {
    console.log("This address has no UTxOs. Fund it from a faucet first.");
    return;
  }

  const feeBuffer = 500_000n;
  const needed = sendLovelace + feeBuffer;
  const { selected, totalLovelace } = selectInputs(utxos, needed);

  console.log(`\nSelected ${selected.length} UTxO(s) as inputs:`);

  for (const utxo of selected) {
    const lovelace = getLovelaceAmount(utxo.output.amount);
    console.log(`  ${utxo.input.txHash}#${utxo.input.outputIndex}: ${lovelaceToAda(lovelace)} ADA`);

    for (const line of summarizeAssets(utxo.output.amount)) {
      console.log(`    ${line}`);
    }
  }

  console.log(`\nTotal input value: ${lovelaceToAda(totalLovelace)} ADA (${totalLovelace.toString()} lovelace)`);
  console.log(`Sending to recipient: ${lovelaceToAda(sendLovelace)} ADA`);

  const estimatedFee = 200_000n;
  const change = totalLovelace - sendLovelace - estimatedFee;

  console.log(`Estimated fee: ${lovelaceToAda(estimatedFee)} ADA (${estimatedFee.toString()} lovelace)`);

  if (change < 0n) {
    console.log("Not enough ADA. Increase input UTxO selection.");
    return;
  }

  console.log(`Estimated change back to sender: ${lovelaceToAda(change)} ADA (${change.toString()} lovelace)`);

  console.log("\nNow building the unsigned transaction using the builder...");

  const protocolParams = await provider.fetchProtocolParameters();
  const builder = new MeshTxBuilder({
    fetcher: provider,
    submitter: provider,
    params: protocolParams,
  });

  builder.changeAddress(address);
  builder.selectUtxosFrom(utxos);

  builder.txOut(recipient, [
    { unit: "lovelace", quantity: sendLovelace.toString() },
  ]);

  try {
    const unsignedTx = await builder.complete();

    console.log(`\nUnsigned transaction built successfully.`);
    console.log(`Hex length: ${unsignedTx.length} characters`);

    const txBody = unsignedTx.length > 64
      ? `${unsignedTx.slice(0, 64)}...${unsignedTx.slice(-32)}`
      : unsignedTx;

    console.log(`Transaction hex preview: ${txBody}`);

    console.log("\nStudy prompt:");
    console.log("This unsigned transaction consumes full UTxOs and creates new outputs.");
    console.log("The builder automatically selected the appropriate inputs and calculated the fee.");
    console.log("It has not been signed or submitted. No real ADA has moved.");
    console.log("A wallet would review this structure before signing.");
  } catch (error: unknown) {
    console.error("Transaction building failed:");
    console.error(error);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
