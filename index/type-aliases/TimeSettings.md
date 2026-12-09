[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / TimeSettings

# Type Alias: TimeSettings

> **TimeSettings** = `object`

Defined in: [src/types/TimeSettings.ts:11](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L11)

Time Settings, which can be set using timeTracker.editSettings

## Properties

### dayEndTime?

> `optional` **dayEndTime?**: `number`

Defined in: [src/types/TimeSettings.ts:21](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L21)

Maximum time of the day

#### Default

```ts
24
```

***

### dayStartTime?

> `optional` **dayStartTime?**: `number`

Defined in: [src/types/TimeSettings.ts:16](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L16)

Minimum time of the day

#### Default

```ts
0
```

***

### defaultTimeSpent?

> `optional` **defaultTimeSpent?**: `number`

Defined in: [src/types/TimeSettings.ts:26](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L26)

Default time spent

#### Default

```ts
1
```

***

### getDayName?

> `optional` **getDayName?**: (`weekDayNumber`) => `string`

Defined in: [src/types/TimeSettings.ts:62](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L62)

Week days name

#### Parameters

##### weekDayNumber

`number`

The current week day number (from: 0 - to: [weekLength](#weeklength) - 1).

#### Returns

`string`

The name of the week day.

#### Example

```ts
(weekDayNumber: number) => {
    const weekDaysNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return weekDaysNames[weekDayNumber];
}
```

***

### timeSlots?

> `optional` **timeSlots?**: [`ITimeStlot`](ITimeStlot.md)[]

Defined in: [src/types/TimeSettings.ts:39](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L39)

Time slots

#### Default

```ts
[]
```

#### Example

```ts
[
  { name: 'Morning', startTime: 5 },
  { name: 'Afternoon', startTime: 12 },
  { name: 'Evening', startTime: 18 },
  { name: 'Night', startTime: 22 }
]

***

### weekendStartDay?

> `optional` **weekendStartDay?**: `number`

Defined in: [src/types/TimeSettings.ts:49](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L49)

Weekend start day. For example, if the real life weekend starts on Saturday, then the value should be 6

#### Default

```ts
weekLength - 1
```

***

### weekLength?

> `optional` **weekLength?**: `number`

Defined in: [src/types/TimeSettings.ts:44](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/types/TimeSettings.ts#L44)

Week length

#### Default

```ts
7
```
