[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / ActiveScheduling

# Interface: ActiveScheduling

Defined in: [src/interface/activity/ActiveScheduling.ts:4](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/activity/ActiveScheduling.ts#L4)

## Extended by

- [`StoredCommitment`](StoredCommitment.md)
- [`ActivityStoredClassProps`](ActivityStoredClassProps.md)

## Properties

### dateScheduling?

> `readonly` `optional` **dateScheduling?**: [`DateSchedulingInterface`](DateSchedulingInterface.md)

Defined in: [src/interface/activity/ActiveScheduling.ts:12](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/activity/ActiveScheduling.ts#L12)

Used to schedule what date it will be added and removed.

***

### timeSlot?

> `readonly` `optional` **timeSlot?**: [`TimeSchedulingInterface`](TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](TimeSchedulingInterface.md)[]

Defined in: [src/interface/activity/ActiveScheduling.ts:8](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/activity/ActiveScheduling.ts#L8)

Time slot in which activity/commitment will be active.
