[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / StoredCommitment

# Interface: StoredCommitment

Defined in: [src/handlers/state.ts:9](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L9)

A commitment added during the game session (see `routine.add`).

## Extends

- [`ActiveScheduling`](ActiveScheduling.md)

## Properties

### dateScheduling?

> `readonly` `optional` **dateScheduling?**: [`DateSchedulingInterface`](DateSchedulingInterface.md)

Defined in: [src/interface/activity/ActiveScheduling.ts:12](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/activity/ActiveScheduling.ts#L12)

Used to schedule what date it will be added and removed.

#### Inherited from

[`ActiveScheduling`](ActiveScheduling.md).[`dateScheduling`](ActiveScheduling.md#datescheduling)

***

### id

> **id**: `string`

Defined in: [src/handlers/state.ts:10](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L10)

***

### roomId

> **roomId**: `string`

Defined in: [src/handlers/state.ts:11](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/handlers/state.ts#L11)

***

### timeSlot?

> `readonly` `optional` **timeSlot?**: [`TimeSchedulingInterface`](TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](TimeSchedulingInterface.md)[]

Defined in: [src/interface/activity/ActiveScheduling.ts:8](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/activity/ActiveScheduling.ts#L8)

Time slot in which activity/commitment will be active.

#### Inherited from

[`ActiveScheduling`](ActiveScheduling.md).[`timeSlot`](ActiveScheduling.md#timeslot)
