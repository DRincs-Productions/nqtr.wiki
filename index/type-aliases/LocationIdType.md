[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / LocationIdType

# Type Alias: LocationIdType

> **LocationIdType** = \[keyof [`NqtrLocationIds`](../interfaces/NqtrLocationIds.md)\] *extends* \[`never`\] ? `string` : keyof [`NqtrLocationIds`](../interfaces/NqtrLocationIds.md)

Defined in: [src/registries/NqtrIds.ts:62](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/registries/NqtrIds.ts#L62)

The type used wherever a location ID is expected.

- **Default** — resolves to `string`.
- **Augmented** — resolves to the union of known location IDs once
  [NqtrLocationIds](../interfaces/NqtrLocationIds.md) has been extended.
