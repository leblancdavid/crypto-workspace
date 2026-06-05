# UTxO And eUTxO

## UTxO

A UTxO is an output from a previous transaction that has not been spent yet.

You can think of it as a spendable chunk of value with a lock on it.

That lock may be:

- a public-key-based lock, meaning a signature is required
- a script-based lock, meaning validator logic must approve the spend

## A Simple Example

Imagine your wallet controls two UTxOs:

- `3 ADA`
- `5 ADA`

If you want to send `4 ADA`, your wallet may consume the `5 ADA` UTxO, create:

- `4 ADA` to the recipient
- remaining ADA back to you as change
- minus fees

The important idea is that the original `5 ADA` UTxO disappears once spent. Transactions replace old UTxOs with new ones.

## Why Change Exists

Because a UTxO is consumed whole. You do not shave off part of it in place.

That is why wallets often create a change output back to the sender.

## eUTxO

The `e` in `eUTxO` stands for `extended`.

Cardano extends the UTxO model with extra features needed for smart contracts, especially:

- datums
- redeemers
- script context
- script validation rules

This lets Cardano keep the UTxO model while supporting richer application logic.

## Why It Matters For Learning

If you understand UTxOs, you can reason about:

- transaction building
- fees and change
- why validators check spends of specific outputs
- why contract state is usually represented through UTxOs and data attached to them
