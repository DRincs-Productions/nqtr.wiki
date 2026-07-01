[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / TimeSchedulingInterface

# Interface: TimeSchedulingInterface

Defined in: [src/interface/TimeSchedulingInterface.ts:1](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/TimeSchedulingInterface.ts#L1)

## Properties

### from

> **from**: `number`

Defined in: [src/interface/TimeSchedulingInterface.ts:6](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/TimeSchedulingInterface.ts#L6)

The time when the item starts. If the item is not started yet, it will be hidden.
If you set 3, the item will be hidden into times 1 and 2, and will be shown from time 3.

***

### to?

> `optional` **to?**: `number`

Defined in: [src/interface/TimeSchedulingInterface.ts:12](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/TimeSchedulingInterface.ts#L12)

The time when the item ends. If the item is ended yet, it will be hidden.
If you set 3, the item will be shown into times 1 and 2 and will be hidden from time 3.

#### Default

```ts
timeTracker.dayEndTime + 1
```
