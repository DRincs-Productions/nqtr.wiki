[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / QuestStoredClassProps

# Interface: QuestStoredClassProps

Defined in: [src/classes/quest/QuestStoredClass.ts:9](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/quest/QuestStoredClass.ts#L9)

## Properties

### onContinue?

> `optional` **onContinue?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](QuestInterface.md)\>

Defined in: [src/classes/quest/QuestStoredClass.ts:21](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/quest/QuestStoredClass.ts#L21)

The function that will be executed when a stage end in the quest.

***

### ~~onNextStage?~~

> `optional` **onNextStage?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](QuestInterface.md)\>

Defined in: [src/classes/quest/QuestStoredClass.ts:17](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/quest/QuestStoredClass.ts#L17)

#### Deprecated

Use [onContinue](#oncontinue) instead.

***

### onStart?

> `optional` **onStart?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](QuestInterface.md)\>

Defined in: [src/classes/quest/QuestStoredClass.ts:13](https://github.com/DRincs-Productions/nqtr/blob/edd7b9b82a8c180c06f026afd52a6332d831e96f/src/classes/quest/QuestStoredClass.ts#L13)

The function that will be executed when the quest starts.
