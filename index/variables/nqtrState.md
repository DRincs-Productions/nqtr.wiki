[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / nqtrState

# Variable: nqtrState

> `const` **nqtrState**: `object`

Defined in: [src/handlers/state.ts:48](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L48)

**`Internal`**

The live NQTR game state. Used internally by the NQTR handlers and classes: to change it, use
`navigator`, `timeTracker` and `routine` instead.

## Type Declaration

### currentRoomId

#### Get Signature

> **get** **currentRoomId**(): `string` \| `undefined`

##### Returns

`string` \| `undefined`

#### Set Signature

> **set** **currentRoomId**(`value`): `void`

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

### lastEvent

#### Get Signature

> **get** **lastEvent**(): `LastEventType` \| `undefined`

##### Returns

`LastEventType` \| `undefined`

#### Set Signature

> **set** **lastEvent**(`value`): `void`

##### Parameters

###### value

`LastEventType` \| `undefined`

##### Returns

`void`

### temporaryCommitments

#### Get Signature

> **get** **temporaryCommitments**(): `object`

##### Returns

`object`

#### Set Signature

> **set** **temporaryCommitments**(`value`): `void`

##### Parameters

###### value

\{\[`commitmentId`: `string`\]: [`StoredCommitment`](../interfaces/StoredCommitment.md); \}

##### Returns

`void`

### time

#### Get Signature

> **get** **time**(): `TimeDataType`

##### Returns

`TimeDataType`

#### Set Signature

> **set** **time**(`value`): `void`

##### Parameters

###### value

`TimeDataType`

##### Returns

`void`

### clear()

> **clear**(): `void`

Reset the state to the beginning of a new game.

#### Returns

`void`

### export()

> **export**(): [`NqtrGameState`](../interfaces/NqtrGameState.md)

#### Returns

[`NqtrGameState`](../interfaces/NqtrGameState.md)

A copy of the current state, safe to put in a save or in a history step.

### restore()

> **restore**(`data`): `void`

Replace the current state with a copy of `data`. Missing data (e.g. a save made before it
existed) resets the state.

#### Parameters

##### data

`Partial`\<[`NqtrGameState`](../interfaces/NqtrGameState.md)\> \| `undefined`

#### Returns

`void`
