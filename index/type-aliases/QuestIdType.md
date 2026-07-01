[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / QuestIdType

# Type Alias: QuestIdType

> **QuestIdType** = \[keyof [`NqtrQuestIds`](../interfaces/NqtrQuestIds.md)\] *extends* \[`never`\] ? `string` : keyof [`NqtrQuestIds`](../interfaces/NqtrQuestIds.md)

Defined in: [src/registries/NqtrIds.ts:82](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/registries/NqtrIds.ts#L82)

The type used wherever a quest ID is expected.

- **Default** — resolves to `string`.
- **Augmented** — resolves to the union of known quest IDs once
  [NqtrQuestIds](../interfaces/NqtrQuestIds.md) has been extended.
