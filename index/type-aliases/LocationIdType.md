[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / LocationIdType

# Type Alias: LocationIdType

> **LocationIdType** = \[keyof [`NqtrLocationIds`](../interfaces/NqtrLocationIds.md)\] *extends* \[`never`\] ? `string` : keyof [`NqtrLocationIds`](../interfaces/NqtrLocationIds.md)

Defined in: [src/registries/NqtrIds.ts:62](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/registries/NqtrIds.ts#L62)

The type used wherever a location ID is expected.

- **Default** — resolves to `string`.
- **Augmented** — resolves to the union of known location IDs once
  [NqtrLocationIds](../interfaces/NqtrLocationIds.md) has been extended.
