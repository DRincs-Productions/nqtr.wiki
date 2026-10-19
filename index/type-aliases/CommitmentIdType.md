[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / CommitmentIdType

# Type Alias: CommitmentIdType

> **CommitmentIdType** = \[keyof [`NqtrCommitmentIds`](../interfaces/NqtrCommitmentIds.md)\] *extends* \[`never`\] ? `string` : keyof [`NqtrCommitmentIds`](../interfaces/NqtrCommitmentIds.md)

Defined in: [src/registries/NqtrIds.ts:51](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/registries/NqtrIds.ts#L51)

The type used wherever a commitment ID is expected.

- **Default** — resolves to `string`.
- **Augmented** — resolves to the union of known commitment IDs once
  [NqtrCommitmentIds](../interfaces/NqtrCommitmentIds.md) has been extended.
