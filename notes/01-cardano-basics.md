# Cardano Basics

Cardano is a proof-of-stake blockchain built around a UTxO-based transaction model.

If you have seen Ethereum before, the first important thing to unlearn is the idea that the chain mostly revolves around mutable account balances and contracts that actively do things. On Cardano, the important object is the UTxO.

## The Basic Mental Model

A Cardano transaction:

1. consumes existing UTxOs as inputs
2. creates new UTxOs as outputs
3. may require signatures
4. may include validation by scripts

This means value moves by replacing old outputs with new outputs.

## What Makes Cardano Feel Different

### UTxO-first design

Value is not one mutable balance entry. It is spread across discrete outputs.

### Smart contracts as validators

Contracts do not wake up and act on their own. A user proposes a transaction, and the validator either accepts or rejects it.

### Native tokens

Cardano supports native assets directly at the ledger level, so simple token transfers do not require ERC-20 style contract logic.

## Beginner Goal

Before writing any validator, you should be able to explain:

1. what a UTxO is
2. what a transaction input points to
3. why a payment often creates change
4. what a signature proves

Once that is clear, the CLI exercises in this repo will make much more sense.
