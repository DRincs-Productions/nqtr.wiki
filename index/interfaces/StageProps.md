[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / StageProps

# Interface: StageProps

Defined in: [src/interface/quest/StageProps.ts:5](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L5)

## Properties

### adviceDescription?

> `optional` **adviceDescription?**: `string`

Defined in: [src/interface/quest/StageProps.ts:25](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L25)

The advice description of the stage.

#### Default

```ts
""
```

***

### deltaDateRequired?

> `optional` **deltaDateRequired?**: `number`

Defined in: [src/interface/quest/StageProps.ts:34](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L34)

The number of day/date required to start the stage.

#### Example

```ts
If the value is 3, and the previous stage ends on date 1, the stage will start on date 4.
```

***

### description?

> `optional` **description?**: `string`

Defined in: [src/interface/quest/StageProps.ts:20](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L20)

The description of the stage.

#### Default

```ts
""
```

***

### flags?

> `optional` **flags?**: `StageFlags`[]

Defined in: [src/interface/quest/StageProps.ts:10](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L10)

The flags of the stage.

#### Default

```ts
[]
```

***

### flagsRequired?

> `optional` **flagsRequired?**: `StageFlags`[]

Defined in: [src/interface/quest/StageProps.ts:39](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L39)

The flags required to start the stage.

#### Default

```ts
[]
```

***

### image?

> `optional` **image?**: `string`

Defined in: [src/interface/quest/StageProps.ts:29](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L29)

The image of the stage.

***

### name?

> `optional` **name?**: `string`

Defined in: [src/interface/quest/StageProps.ts:15](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L15)

The name of the stage.

#### Default

```ts
""
```

***

### onEnd?

> `optional` **onEnd?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](StageInterface.md)\>

Defined in: [src/interface/quest/StageProps.ts:57](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L57)

The function that will be executed when the stage ends.

***

### onStart?

> `optional` **onStart?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`StageInterface`](StageInterface.md)\>

Defined in: [src/interface/quest/StageProps.ts:53](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L53)

The function that will be executed when the stage starts.

***

### questsRequired?

> `optional` **questsRequired?**: [`QuestsRequiredType`](../type-aliases/QuestsRequiredType.md)[]

Defined in: [src/interface/quest/StageProps.ts:44](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L44)

The quests required to start the stage.

#### Default

```ts
[]
```

***

### requestDescriptionToStart?

> `optional` **requestDescriptionToStart?**: `string`

Defined in: [src/interface/quest/StageProps.ts:49](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/interface/quest/StageProps.ts#L49)

The description to request to start the stage.

#### Default

```ts
""
```
