# Glossary

## ADA

The native currency of Cardano.

## UTxO

Unspent transaction output. A piece of value created by a transaction that can later be consumed as an input in another transaction.

## eUTxO

Extended UTxO. Cardano extends the basic UTxO model with additional data and script validation features, which is the foundation for Cardano smart contracts.

## Wallet

Software that manages keys, derives addresses, and signs transactions.

## Address

A destination on Cardano that can hold value. Some addresses are controlled by keys, while script addresses are controlled by validator logic.

## Transaction Input

A reference to a previously created UTxO that is being consumed.

## Transaction Output

A new UTxO created by a transaction.

## Change Output

An output that sends the remainder of the consumed value back to the sender after payment and fees are accounted for.

## Native Token

A Cardano asset supported directly by the ledger. Unlike ERC-20 style tokens, Cardano native tokens do not always require a smart contract for ordinary transfers.

## Validator

On-chain code that approves or rejects a transaction that tries to spend a script-controlled UTxO.

## Datum

Data attached to a script UTxO when it is created. Often used as contract state.

## Redeemer

Data provided when spending a script UTxO. Usually expresses the action the transaction is attempting.

## Script Context

The transaction information visible to on-chain code, such as inputs, outputs, signers, fees, minted assets, and validity range.

## Script Address

An address derived from a validator script. UTxOs sent there can only be spent if the validator approves.

## Off-chain Code

Regular application code that builds transactions, fetches chain data, and prepares interactions that a validator will accept.

## On-chain Code

Validator logic compiled to Cardano's execution format and run by the network during transaction validation.
