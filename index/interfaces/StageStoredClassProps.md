[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / StageStoredClassProps

# Interface: StageStoredClassProps

Defined in: [src/classes/quest/StageStoredClass.ts:8](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L8)

## Properties

### deltaDateRequired?

> `optional` **deltaDateRequired?**: `number`

Defined in: [src/classes/quest/StageStoredClass.ts:21](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L21)

The number of day/date required to start the stage.

#### Example

```ts
If the value is 3, and the previous stage ends on day 1, the stage will start on day 4.
```

***

### onEnd?

> `optional` **onEnd?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](StageInterface.md)\>

Defined in: [src/classes/quest/StageStoredClass.ts:16](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L16)

The function that will be executed when the stage ends.

***

### onStart?

> `optional` **onStart?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](StageInterface.md)\>

Defined in: [src/classes/quest/StageStoredClass.ts:12](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L12)

The function that will be executed when the stage starts.

***

### questsRequired?

> `optional` **questsRequired?**: [`QuestsRequiredType`](../type-aliases/QuestsRequiredType.md)[]

Defined in: [src/classes/quest/StageStoredClass.ts:26](https://github.com/DRincs-Productions/nqtr/blob/f2d2ed701aeacb4d7e28b0deea9854d199e49a6a/src/classes/quest/StageStoredClass.ts#L26)

The quests required to start the stage.

#### Default

```ts
[]
```
