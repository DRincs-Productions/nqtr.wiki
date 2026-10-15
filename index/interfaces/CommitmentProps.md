[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / CommitmentProps

# Interface: CommitmentProps

Defined in: [src/interface/activity/CommitmentProps.ts:6](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L6)

## Properties

### dateScheduling?

> `readonly` `optional` **dateScheduling?**: [`DateSchedulingInterface`](DateSchedulingInterface.md)

Defined in: [src/interface/activity/CommitmentProps.ts:19](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L19)

Used to schedule what date it will be added and removed.

***

### disabled?

> `optional` **disabled?**: `string` \| `boolean`

Defined in: [src/interface/activity/CommitmentProps.ts:42](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L42)

Whether is disabled. You can also pass a Pixi'VN flag name.
If it is disabled this commitment will not be taken into consideration. So the characters will not be in the room, but will be busy with other commitments.

#### Default

```ts
false
```

***

### executionType?

> `optional` **executionType?**: [`ExecutionType`](../type-aliases/ExecutionType.md)

Defined in: [src/interface/activity/CommitmentProps.ts:29](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L29)

Execution type. If is "automatic" the onRun() runned automatically when the palayer is in the room. If is "interaction" the player must interact with the character to run the onRun() function.
If you set "automatic" remember to remove the commitment when it is no longer needed, because otherwise it repeats itself every time.

#### Default

```ts
"interaction"
```

***

### hidden?

> `optional` **hidden?**: `string` \| `boolean`

Defined in: [src/interface/activity/CommitmentProps.ts:47](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L47)

Whether is hidden. You can also pass a Pixi'VN flag name.

#### Default

```ts
false
```

***

### icon?

> `optional` **icon?**: `string`

Defined in: [src/interface/activity/CommitmentProps.ts:51](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L51)

The icon of the commitment.

***

### image?

> `optional` **image?**: `string`

Defined in: [src/interface/activity/CommitmentProps.ts:23](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L23)

The image ofthe Commitment.

***

### name?

> `optional` **name?**: `string`

Defined in: [src/interface/activity/CommitmentProps.ts:11](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L11)

The name

#### Default

```ts
""
```

***

### onRun?

> `optional` **onRun?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`CommitmentInterface`](CommitmentInterface.md)\>

Defined in: [src/interface/activity/CommitmentProps.ts:36](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L36)

Is a function that is called when the player interacts with the character.

#### Param

**commitment**

#### Returns

#### Default

```ts
undefined
```

***

### priority?

> `optional` **priority?**: `number`

Defined in: [src/interface/activity/CommitmentProps.ts:57](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L57)

The priority. The higher the number, the higher the priority.
To ensure that a character is not in 2 places at the same time, if there are 2 or more valid commits at the same time and with the same character, the one with the highest priority will be chosen.

#### Default

```ts
0
```

***

### timeSlot?

> `readonly` `optional` **timeSlot?**: [`TimeSchedulingInterface`](TimeSchedulingInterface.md)

Defined in: [src/interface/activity/CommitmentProps.ts:15](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/activity/CommitmentProps.ts#L15)

Time slot in which activity/commitment will be active.
