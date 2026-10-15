[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / MapIdType

# Type Alias: MapIdType

> **MapIdType** = \[keyof [`NqtrMapIds`](../interfaces/NqtrMapIds.md)\] *extends* \[`never`\] ? `string` : keyof [`NqtrMapIds`](../interfaces/NqtrMapIds.md)

Defined in: [src/registries/NqtrIds.ts:73](https://github.com/DRincs-Productions/nqtr/blob/5bce310b07634c8f3edf8b008ddb3d5002a5e00d/src/registries/NqtrIds.ts#L73)

The type used wherever a map ID is expected.

- **Default** — resolves to `string`.
- **Augmented** — resolves to the union of known map IDs once
  [NqtrMapIds](../interfaces/NqtrMapIds.md) has been extended.
