[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / QuestInterface

# Interface: QuestInterface

Defined in: [src/interface/quest/QuestInterface.ts:5](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L5)

## Extends

- `QuestBaseInternalInterface`

## Properties

### completed

> `readonly` **completed**: `boolean`

Defined in: [src/interface/quest/QuestInterface.ts:40](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L40)

If the quest is completed.

#### Inherited from

`QuestBaseInternalInterface.completed`

***

### currentStage?

> `readonly` `optional` **currentStage?**: [`StageInterface`](StageInterface.md)

Defined in: [src/interface/quest/QuestInterface.ts:25](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L25)

The current stage.

#### Inherited from

`QuestBaseInternalInterface.currentStage`

***

### currentStageIndex?

> `optional` **currentStageIndex?**: `number`

Defined in: [src/interface/quest/QuestInterface.ts:20](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L20)

The index of the current stage.

#### Inherited from

`QuestBaseInternalInterface.currentStageIndex`

***

### currentStageMustStart

> `readonly` **currentStageMustStart**: `boolean`

Defined in: [src/interface/quest/QuestInterface.ts:95](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L95)

If the current stage must start. It is true if the current stage is not started, can start and not completed.

#### Inherited from

`QuestBaseInternalInterface.currentStageMustStart`

***

### failed

> `readonly` **failed**: `boolean`

Defined in: [src/interface/quest/QuestInterface.ts:45](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L45)

If the quest is failed.

#### Inherited from

`QuestBaseInternalInterface.failed`

***

### id

> `readonly` **id**: `string`

Defined in: [src/interface/quest/QuestInterface.ts:11](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L11)

The id of the quest.

#### Inherited from

`QuestBaseInternalInterface.id`

***

### inProgress

> `readonly` **inProgress**: `boolean`

Defined in: [src/interface/quest/QuestInterface.ts:35](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L35)

If the quest is started and not completed and not failed.

#### Inherited from

`QuestBaseInternalInterface.inProgress`

***

### onContinue?

> `readonly` `optional` **onContinue?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<`QuestInterface`\>

Defined in: [src/interface/quest/QuestInterface.ts:59](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L59)

The function that will be called when the quest goes to the next stage.

#### Inherited from

`QuestBaseInternalInterface.onContinue`

***

### ~~onNextStage?~~

> `readonly` `optional` **onNextStage?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<`QuestInterface`\>

Defined in: [src/interface/quest/QuestInterface.ts:55](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L55)

#### Deprecated

Use [onContinue](#oncontinue) instead. The function that will be called when the quest goes to the next stage.

#### Inherited from

`QuestBaseInternalInterface.onNextStage`

***

### onStart?

> `readonly` `optional` **onStart?**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<`QuestInterface`\>

Defined in: [src/interface/quest/QuestInterface.ts:50](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L50)

The function that will be called when the quest starts.

#### Inherited from

`QuestBaseInternalInterface.onStart`

***

### stages

> `readonly` **stages**: [`StageInterface`](StageInterface.md)[]

Defined in: [src/interface/quest/QuestInterface.ts:15](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L15)

The stages of the quest.

#### Inherited from

`QuestBaseInternalInterface.stages`

***

### started

> `readonly` **started**: `boolean`

Defined in: [src/interface/quest/QuestInterface.ts:30](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L30)

If the quest is started.

#### Inherited from

`QuestBaseInternalInterface.started`

## Methods

### advanceIfCompleted()

> **advanceIfCompleted**(`props`): `Promise`\<`boolean`\>

Defined in: [src/interface/quest/QuestInterface.ts:74](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L74)

Go to the next stage if the current stage is completed.
If you want to force the change of stage, use [advanceUnconditionally](#advanceunconditionally).

#### Parameters

##### props

[`OnRunProps`](OnRunProps.md)

The properties. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`boolean`\>

true if the stage was changed, false otherwise.

#### Inherited from

`QuestBaseInternalInterface.advanceIfCompleted`

***

### advanceUnconditionally()

> **advanceUnconditionally**(`props`): `Promise`\<`boolean`\>

Defined in: [src/interface/quest/QuestInterface.ts:90](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L90)

Ignore the completed state of the current stage and go to the next stage without checking if the current stage is completed.
If you want to go to the next stage only if the current stage is completed, use [advanceIfCompleted](#advanceifcompleted).

#### Parameters

##### props

[`OnRunProps`](OnRunProps.md)

The properties. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`boolean`\>

returns true if the stage was changed, false otherwise.

#### Inherited from

`QuestBaseInternalInterface.advanceUnconditionally`

***

### continue()

> **continue**(`props`): `Promise`\<`boolean`\>

Defined in: [src/interface/quest/QuestInterface.ts:82](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L82)

Complete the current stage and go to the next stage with [advanceUnconditionally](#advanceunconditionally).
If you want to go to the next stage only if the current stage is completed, use [advanceIfCompleted](#advanceifcompleted).

#### Parameters

##### props

[`OnRunProps`](OnRunProps.md)

The properties. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`boolean`\>

true if the stage was changed, false otherwise.

#### Inherited from

`QuestBaseInternalInterface.continue`

***

### start()

> **start**(`props`): `Promise`\<`void`\>

Defined in: [src/interface/quest/QuestInterface.ts:66](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L66)

Start the quest.

#### Parameters

##### props

[`OnRunProps`](OnRunProps.md)

The properties for the start stage. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`void`\>

#### Inherited from

`QuestBaseInternalInterface.start`

***

### startCurrentStage()

> **startCurrentStage**(`props`): `Promise`\<`void`\>

Defined in: [src/interface/quest/QuestInterface.ts:101](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/interface/quest/QuestInterface.ts#L101)

Start the current stage. This is a system function, do not use it directly.

#### Parameters

##### props

[`OnRunProps`](OnRunProps.md)

The properties for the start stage. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`void`\>

#### Inherited from

`QuestBaseInternalInterface.startCurrentStage`
