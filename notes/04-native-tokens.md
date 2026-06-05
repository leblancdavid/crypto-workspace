# Native Tokens

One of the most important differences between Cardano and many other blockchains is that Cardano supports native assets directly in the ledger.

## Why This Matters

On many blockchains, fungible token logic is usually implemented through smart contracts. On Cardano, ordinary transfers of native tokens are handled as part of normal ledger rules.

That changes the mental model:

- transferring a native token is often just a normal transaction
- the ledger understands multi-asset values directly
- smart contracts are still useful, but not required for every token movement

## What To Learn First

Before you try minting anything, understand:

1. policy IDs
2. asset names
3. multi-asset balances
4. the difference between minting policy logic and ordinary transfers

## Learning Goal

Be able to explain why Cardano native tokens are not just Cardano's version of ERC-20.
