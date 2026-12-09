[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / TimeSchedulingInterface

# Interface: TimeSchedulingInterface

Defined in: [src/interface/TimeSchedulingInterface.ts:1](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/TimeSchedulingInterface.ts#L1)

## Properties

### from

> **from**: `number`

Defined in: [src/interface/TimeSchedulingInterface.ts:6](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/TimeSchedulingInterface.ts#L6)

The time when the item starts. If the item is not started yet, it will be hidden.
If you set 3, the item will be hidden into times 1 and 2, and will be shown from time 3.

***

### to?

> `optional` **to?**: `number`

Defined in: [src/interface/TimeSchedulingInterface.ts:12](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/interface/TimeSchedulingInterface.ts#L12)

The time when the item ends. If the item is ended yet, it will be hidden.
If you set 3, the item will be shown into times 1 and 2 and will be hidden from time 3.

#### Default

```ts
timeTracker.dayEndTime + 1
```
