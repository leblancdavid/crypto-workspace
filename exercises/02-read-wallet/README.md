# Read Wallet Exercise

Goal: inspect a Cardano address and understand its balance as UTxOs instead of one mutable account balance.

## Setup

1. Copy `.env.example` to `.env`
2. Fill in your Blockfrost API key
3. Set `CARDANO_ADDRESS` to a Cardano address you want to inspect
4. Run `npm install`
5. Run `npm run inspect`

## What this exercise teaches

1. A balance is represented by one or more UTxOs
2. Each UTxO is a separate spendable output
3. A future payment transaction will consume one or more of those outputs as inputs

## Questions to answer

1. How many UTxOs does the address have?
2. How much ADA is stored across those UTxOs?
3. Are there any non-ADA assets on the address?
4. If you wanted to send ADA, which UTxOs might a wallet choose as inputs?
