# Build Payment Exercise

Goal: build a simple ADA payment transaction and inspect its structure before you ever add smart contracts.

## Setup

1. Copy `.env.example` to `.env`
2. Fill in your Blockfrost API key
3. Set `CARDANO_ADDRESS` to your sender address (the one funded from the faucet)
4. Set `RECIPIENT_ADDRESS` to the recipient address
5. Set `SEND_ADA` to the amount you want to send (e.g., 25)
6. Run `npm install`
7. Run `npm run build`

## What this exercise teaches

1. A payment transaction consumes one or more UTxOs as inputs
2. The transaction creates new outputs: one for the recipient, one for change back to sender
3. Fees are deducted from the input value
4. No smart contract is required for simple ADA transfers
5. The unsigned transaction can be inspected before signing

## Questions to answer

1. Which UTxOs were selected as inputs?
2. What output goes to the recipient?
3. Why is there a change output?
4. What is the estimated fee?
5. Why is no smart contract required?