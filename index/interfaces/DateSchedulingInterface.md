[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / DateSchedulingInterface

# Interface: DateSchedulingInterface

Defined in: [src/interface/DateSchedulingInterface.ts:1](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/DateSchedulingInterface.ts#L1)

## Properties

### from

> **from**: `number`

Defined in: [src/interface/DateSchedulingInterface.ts:6](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/DateSchedulingInterface.ts#L6)

The start date. If the item hasn't started yet, it will be hidden.
If you set it to 3, the item will be hidden on dates 1 and 2 and will be shown starting on date 3.

***

### to?

> `optional` **to?**: `number`

Defined in: [src/interface/DateSchedulingInterface.ts:12](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/interface/DateSchedulingInterface.ts#L12)

The date when the item ends. If the item is ended yet, it will be deleted or hidden.
If you set { from: 0, to: 3 }, the item will be shown into dates 1 and 2 and will be deleted or hidden from date 3.

#### Default

```ts
undefined
```
