[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / ActiveScheduling

# Interface: ActiveScheduling

Defined in: [src/interface/activity/ActiveScheduling.ts:4](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/activity/ActiveScheduling.ts#L4)

## Extended by

- [`ActivityStoredClassProps`](ActivityStoredClassProps.md)

## Properties

### dateScheduling?

> `readonly` `optional` **dateScheduling?**: [`DateSchedulingInterface`](DateSchedulingInterface.md)

Defined in: [src/interface/activity/ActiveScheduling.ts:12](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/activity/ActiveScheduling.ts#L12)

Used to schedule what date it will be added and removed.

***

### timeSlot?

> `readonly` `optional` **timeSlot?**: [`TimeSchedulingInterface`](TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](TimeSchedulingInterface.md)[]

Defined in: [src/interface/activity/ActiveScheduling.ts:8](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/activity/ActiveScheduling.ts#L8)

Time slot in which activity/commitment will be active.
