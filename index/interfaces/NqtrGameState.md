[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / NqtrGameState

# Interface: NqtrGameState

Defined in: [src/handlers/state.ts:18](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L18)

The NQTR game state: everything NQTR keeps outside the stored classes (rooms, activities, quests…).
It is saved, restored with the save, rewound when the player goes back and reset by `Game.clear`.

## Properties

### currentRoomId?

> `optional` **currentRoomId?**: `string`

Defined in: [src/handlers/state.ts:22](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L22)

The id of the room where the player currently is.

***

### lastEvent?

> `optional` **lastEvent?**: `LastEventType`

Defined in: [src/handlers/state.ts:30](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L30)

The last room or time change, used to record automatic commitments in the history.

***

### temporaryCommitments

> **temporaryCommitments**: `object`

Defined in: [src/handlers/state.ts:34](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L34)

The commitments added during the game session, by id.

#### Index Signature

\[`commitmentId`: `string`\]: [`StoredCommitment`](StoredCommitment.md)

***

### time

> **time**: `TimeDataType`

Defined in: [src/handlers/state.ts:26](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L26)

The current time and date.
