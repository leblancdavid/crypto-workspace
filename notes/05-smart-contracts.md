# Smart Contracts On Cardano

The single most important idea is this:

Cardano smart contracts are validators.

They do not send funds, call each other, or initiate actions by themselves. They only approve or reject transactions that try to spend script-controlled UTxOs.

## The Three Important Inputs

Conceptually, a validator reasons about:

1. `datum`: existing state attached to the UTxO
2. `redeemer`: action-specific input provided when spending
3. `context`: the transaction being validated

## On-chain vs Off-chain

### On-chain

The validator logic itself.

### Off-chain

The application code that:

- finds UTxOs
- prepares datum and redeemer values
- builds a transaction the validator will accept

Both pieces matter. The validator enforces the rules, but off-chain code is what actually proposes a transaction.

## What To Understand Before Writing A Validator

1. script addresses hold UTxOs
2. spending those UTxOs triggers validation
3. state is usually modeled through consumed and recreated outputs
4. the contract does not own an internal mutable account balance
