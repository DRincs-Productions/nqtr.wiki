[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / ActivityStoredClassProps

# Interface: ActivityStoredClassProps

Defined in: [src/classes/activity/ActivityStoredClass.ts:10](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/activity/ActivityStoredClass.ts#L10)

## Extends

- [`ActiveScheduling`](ActiveScheduling.md)

## Properties

### dateScheduling?

> `readonly` `optional` **dateScheduling?**: [`DateSchedulingInterface`](DateSchedulingInterface.md)

Defined in: [src/interface/activity/ActiveScheduling.ts:12](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/activity/ActiveScheduling.ts#L12)

Used to schedule what date it will be added and removed.

#### Inherited from

[`ActiveScheduling`](ActiveScheduling.md).[`dateScheduling`](ActiveScheduling.md#datescheduling)

***

### timeSlot?

> `readonly` `optional` **timeSlot?**: [`TimeSchedulingInterface`](TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](TimeSchedulingInterface.md)[]

Defined in: [src/interface/activity/ActiveScheduling.ts:8](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/activity/ActiveScheduling.ts#L8)

Time slot in which activity/commitment will be active.

#### Inherited from

[`ActiveScheduling`](ActiveScheduling.md).[`timeSlot`](ActiveScheduling.md#timeslot)
