# Crypto Workspace

This repo is a guided learning workspace for building crypto applications, starting with Cardano and later moving into Midnight.

The first track is intentionally practical:

1. learn the mental model
2. run small TypeScript CLI scripts
3. build simple testnet transactions
4. learn Cardano native tokens
5. write a first Aiken validator
6. connect off-chain and on-chain code

## Why Cardano First

Cardano is a good first stop because it has a mature developer ecosystem and forces you to learn a different blockchain mental model early:

- UTxOs instead of account balances
- validators instead of autonomous contracts
- native tokens at the ledger level

That foundation will make Midnight easier to reason about later.

## Learning Stack

- `Node.js` + `TypeScript`
- `Mesh SDK` for off-chain Cardano work
- `Aiken` for on-chain validator code
- Cardano `testnet` only for early exercises

## Repo Structure

- `notes/`: concept explanations and study guides
- `exercises/`: runnable CLI exercises and later smart contract examples
- `resources/`: glossary and curated links

## Recommended Order

1. Read `resources/glossary.md`
2. Read `notes/01-cardano-basics.md`
3. Read `notes/02-utxo-and-eutxo.md`
4. Read `notes/03-wallets-addresses-transactions.md`
5. Set up the CLI exercises under `exercises/02-read-wallet`
6. Run the balance and UTxO inspection script
7. Move to `exercises/03-build-payment`
8. Read `notes/04-native-tokens.md`
9. Read `notes/05-smart-contracts.md`
10. Read `notes/06-aiken.md`

## Milestones

### Milestone 1

You can explain:

- what a UTxO is
- how a transaction consumes inputs and creates outputs
- why change outputs exist
- what a wallet signs

### Milestone 2

You can run a CLI script that:

- loads config
- queries a Cardano address
- prints UTxOs and balance

### Milestone 3

You can build a simple testnet ADA transfer and explain why no smart contract is required.

### Milestone 4

You can explain datum, redeemer, script context, and why Cardano contracts are validators.

### Milestone 5

You can write and test a first Aiken validator.

## Setup

### Local prerequisites

- `Node.js 20+`
- `npm 10+`
- a Cardano API provider account such as Blockfrost
- a testnet wallet or at least a testnet address to inspect

### Environment variables

Each exercise has its own `.env.example`, but the main variables are:

- `CARDANO_NETWORK`: network name such as `preprod` or `preview`
- `BLOCKFROST_API_KEY`: provider API key
- `CARDANO_ADDRESS`: address to inspect or use as sender
- `RECIPIENT_ADDRESS`: address to receive ADA in payment exercises

### Install dependencies

Run inside an exercise folder:

```bash
npm install
```

### Run a script

Example:

```bash
npm run inspect
```

## First Exercises

### `exercises/02-read-wallet`

Goal: inspect an address and understand balance as a set of UTxOs.

### `exercises/03-build-payment`

Goal: build a simple ADA payment transaction and inspect its structure before you ever add smart contracts.

## References

- Cardano developer portal: `https://developers.cardano.org/`
- Cardano TypeScript SDKs: `https://developers.cardano.org/docs/get-started/client-sdks/typescript/overview/`
- Mesh SDK: `https://meshjs.dev/`
- Cardano smart contracts: `https://developers.cardano.org/docs/build/smart-contracts/overview/`
- Aiken: `https://developers.cardano.org/docs/build/smart-contracts/languages/aiken/overview/`
- Midnight docs: `https://docs.midnight.network/`
