# Wallets, Addresses, And Transactions

## Wallets

A wallet manages cryptographic keys and signs transactions.

For learning, it is useful to separate two ideas:

1. the wallet as user-facing software
2. the underlying keys and addresses used by that software

In Cardano, a wallet does not just hold one balance number. It controls a set of UTxOs associated with its addresses.

## Addresses

An address is where value can be sent.

There are two broad categories to care about early on:

- key-controlled addresses
- script addresses

Key-controlled addresses are spent with signatures.
Script addresses are spent only if validator rules pass.

## Transactions

A transaction usually has:

- inputs
- outputs
- fees
- required signers
- optional metadata or script-related data

## What A Signature Means

A signature proves that the holder of the relevant private key approved the transaction.

For simple ADA transfers between normal addresses, the main validation is often just:

1. the inputs exist
2. the signatures are valid
3. the outputs and fees add up correctly

No smart contract is required.

## Why The First CLI Exercise Is Read-only

Before you submit anything, it is useful to inspect:

- an address
- its UTxOs
- how balances are represented

That gives you the right picture of what the chain stores and what a future transaction will consume.
