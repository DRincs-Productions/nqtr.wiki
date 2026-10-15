[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / MapIdType

# Type Alias: MapIdType

> **MapIdType** = \[keyof [`NqtrMapIds`](../interfaces/NqtrMapIds.md)\] *extends* \[`never`\] ? `string` : keyof [`NqtrMapIds`](../interfaces/NqtrMapIds.md)

Defined in: [src/registries/NqtrIds.ts:73](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/registries/NqtrIds.ts#L73)

The type used wherever a map ID is expected.

- **Default** — resolves to `string`.
- **Augmented** — resolves to the union of known map IDs once
  [NqtrMapIds](../interfaces/NqtrMapIds.md) has been extended.
