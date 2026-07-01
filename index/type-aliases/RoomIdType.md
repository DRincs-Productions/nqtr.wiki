[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / RoomIdType

# Type Alias: RoomIdType

> **RoomIdType** = \[keyof [`NqtrRoomIds`](../interfaces/NqtrRoomIds.md)\] *extends* \[`never`\] ? `string` : keyof [`NqtrRoomIds`](../interfaces/NqtrRoomIds.md)

Defined in: [src/registries/NqtrIds.ts:99](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/registries/NqtrIds.ts#L99)

The type used wherever a room ID is expected.

- **Default** — resolves to `string`.
- **Augmented** — resolves to the union of known room IDs once
  [NqtrRoomIds](../interfaces/NqtrRoomIds.md) has been extended.

## Example

```ts
import type { RoomIdType } from "@drincs/nqtr/registries";

function navigateTo(roomId: RoomIdType) { ... }
navigateTo("bedroom"); // ✅ compile error if "bedroom" is not a known room
```
