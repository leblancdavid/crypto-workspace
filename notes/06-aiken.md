# Aiken

Aiken is a modern smart contract language for Cardano designed specifically for on-chain validator development.

It is a good first language for Cardano validators because it keeps the focus on the validator model instead of making you fight a complicated toolchain.

## What Aiken Is Good For

- writing validators
- testing validation logic
- compiling scripts for use by off-chain applications

## What Aiken Is Not For

Aiken is not your general app framework. You still need off-chain code in another environment, such as TypeScript with Mesh.

## Typical Workflow

1. write validator code in `.ak` files
2. write tests
3. run `aiken build`
4. use the generated script artifact from off-chain code

## Learning Goal

Do not start by trying to build a marketplace.

Start by understanding one validator that locks and unlocks a UTxO under a simple rule.
