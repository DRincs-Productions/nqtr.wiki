[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / QuestBaseModel

# Class: QuestBaseModel

Defined in: [src/classes/quest/QuestBaseModel.ts:4](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestBaseModel.ts#L4)

## Extends

- [`QuestStoredClass`](QuestStoredClass.md)

## Constructors

### Constructor

> **new QuestBaseModel**(`id`, `stages`, `props`): `QuestBaseModel`

Defined in: [src/classes/quest/QuestBaseModel.ts:5](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestBaseModel.ts#L5)

#### Parameters

##### id

`string`

##### stages

[`StageInterface`](../interfaces/StageInterface.md)[]

##### props

[`QuestProps`](../interfaces/QuestProps.md)

#### Returns

`QuestBaseModel`

#### Overrides

[`QuestStoredClass`](QuestStoredClass.md).[`constructor`](QuestStoredClass.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-BDpKUOTf.d.ts:41

Is id of the stored class. is unique for this class.

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`id`](QuestStoredClass.md#id)

## Accessors

### completed

#### Get Signature

> **get** **completed**(): `boolean`

Defined in: [src/classes/quest/QuestStoredClass.ts:58](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L58)

If the quest is completed.

##### Returns

`boolean`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`completed`](QuestStoredClass.md#completed)

***

### currentStage

#### Get Signature

> **get** **currentStage**(): [`StageInterface`](../interfaces/StageInterface.md) \| `undefined`

Defined in: [src/classes/quest/QuestStoredClass.ts:46](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L46)

The current stage.

##### Returns

[`StageInterface`](../interfaces/StageInterface.md) \| `undefined`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`currentStage`](QuestStoredClass.md#currentstage)

***

### currentStageIndex

#### Get Signature

> **get** **currentStageIndex**(): `number` \| `undefined`

Defined in: [src/classes/quest/QuestStoredClass.ts:39](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L39)

The index of the current stage.

##### Returns

`number` \| `undefined`

#### Set Signature

> **set** **currentStageIndex**(`value`): `void`

Defined in: [src/classes/quest/QuestStoredClass.ts:42](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L42)

The index of the current stage.

##### Parameters

###### value

`number` \| `undefined`

##### Returns

`void`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`currentStageIndex`](QuestStoredClass.md#currentstageindex)

***

### currentStageMustStart

#### Get Signature

> **get** **currentStageMustStart**(): `boolean`

Defined in: [src/classes/quest/QuestStoredClass.ts:163](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L163)

If the current stage must start. It is true if the current stage is not started, can start and not completed.

##### Returns

`boolean`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`currentStageMustStart`](QuestStoredClass.md#currentstagemuststart)

***

### description

#### Get Signature

> **get** **description**(): `string`

Defined in: [src/classes/quest/QuestBaseModel.ts:29](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestBaseModel.ts#L29)

The description of the quest.

##### Returns

`string`

***

### failed

#### Get Signature

> **get** **failed**(): `boolean`

Defined in: [src/classes/quest/QuestStoredClass.ts:75](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L75)

If the quest is failed.

##### Returns

`boolean`

#### Set Signature

> **set** **failed**(`value`): `void`

Defined in: [src/classes/quest/QuestStoredClass.ts:78](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L78)

If the quest is failed.

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`failed`](QuestStoredClass.md#failed)

***

### icon

#### Get Signature

> **get** **icon**(): `string` \| `undefined`

Defined in: [src/classes/quest/QuestBaseModel.ts:37](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestBaseModel.ts#L37)

Icon of the quest.

##### Returns

`string` \| `undefined`

***

### image

#### Get Signature

> **get** **image**(): `string` \| `undefined`

Defined in: [src/classes/quest/QuestBaseModel.ts:45](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestBaseModel.ts#L45)

Image of the quest.

##### Returns

`string` \| `undefined`

***

### inDevelopment

#### Get Signature

> **get** **inDevelopment**(): `boolean`

Defined in: [src/classes/quest/QuestBaseModel.ts:53](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestBaseModel.ts#L53)

If the quest is in development.

##### Returns

`boolean`

***

### inProgress

#### Get Signature

> **get** **inProgress**(): `boolean`

Defined in: [src/classes/quest/QuestStoredClass.ts:65](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L65)

If the quest is started and not completed and not failed.

##### Returns

`boolean`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`inProgress`](QuestStoredClass.md#inprogress)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/classes/quest/QuestBaseModel.ts:21](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestBaseModel.ts#L21)

The name of the quest.

##### Returns

`string`

***

### onContinue

#### Get Signature

> **get** **onContinue**(): [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](../interfaces/QuestInterface.md)\> \| `undefined`

Defined in: [src/classes/quest/QuestStoredClass.ts:88](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L88)

The function that will be called when the quest goes to the next stage.

##### Returns

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](../interfaces/QuestInterface.md)\> \| `undefined`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`onContinue`](QuestStoredClass.md#oncontinue)

***

### onStart

#### Get Signature

> **get** **onStart**(): [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](../interfaces/QuestInterface.md)\> \| `undefined`

Defined in: [src/classes/quest/QuestStoredClass.ts:83](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L83)

The function that will be called when the quest starts.

##### Returns

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`QuestInterface`](../interfaces/QuestInterface.md)\> \| `undefined`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`onStart`](QuestStoredClass.md#onstart)

***

### stages

#### Get Signature

> **get** **stages**(): [`StageInterface`](../interfaces/StageInterface.md)[]

Defined in: [src/classes/quest/QuestStoredClass.ts:35](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L35)

The stages of the quest.

##### Returns

[`StageInterface`](../interfaces/StageInterface.md)[]

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`stages`](QuestStoredClass.md#stages)

***

### started

#### Get Signature

> **get** **started**(): `boolean`

Defined in: [src/classes/quest/QuestStoredClass.ts:54](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L54)

If the quest is started.

##### Returns

`boolean`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`started`](QuestStoredClass.md#started)

## Methods

### advanceIfCompleted()

> **advanceIfCompleted**(`props`): `Promise`\<`boolean`\>

Defined in: [src/classes/quest/QuestStoredClass.ts:111](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L111)

Go to the next stage if the current stage is completed.
If you want to force the change of stage, use [advanceUnconditionally](../interfaces/QuestInterface.md#advanceunconditionally).

#### Parameters

##### props

[`OnRunProps`](../interfaces/OnRunProps.md)

The properties. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`boolean`\>

true if the stage was changed, false otherwise.

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`advanceIfCompleted`](QuestStoredClass.md#advanceifcompleted)

***

### advanceUnconditionally()

> **advanceUnconditionally**(`props`): `Promise`\<`boolean`\>

Defined in: [src/classes/quest/QuestStoredClass.ts:136](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L136)

Ignore the completed state of the current stage and go to the next stage without checking if the current stage is completed.
If you want to go to the next stage only if the current stage is completed, use [advanceIfCompleted](../interfaces/QuestInterface.md#advanceifcompleted).

#### Parameters

##### props

[`OnRunProps`](../interfaces/OnRunProps.md)

The properties. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`boolean`\>

returns true if the stage was changed, false otherwise.

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`advanceUnconditionally`](QuestStoredClass.md#advanceunconditionally)

***

### continue()

> **continue**(`props`): `Promise`\<`boolean`\>

Defined in: [src/classes/quest/QuestStoredClass.ts:126](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L126)

Complete the current stage and go to the next stage with [advanceUnconditionally](../interfaces/QuestInterface.md#advanceunconditionally).
If you want to go to the next stage only if the current stage is completed, use [advanceIfCompleted](../interfaces/QuestInterface.md#advanceifcompleted).

#### Parameters

##### props

[`OnRunProps`](../interfaces/OnRunProps.md)

The properties. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`boolean`\>

true if the stage was changed, false otherwise.

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`continue`](QuestStoredClass.md#continue)

***

### getStorageProperty()

> `protected` **getStorageProperty**\<`T`\>(`propertyName`, `idToUse?`): `T` \| `undefined`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-BDpKUOTf.d.ts:55

Get a property from the storage.

#### Type Parameters

##### T

`T` = `StorageElementType`

#### Parameters

##### propertyName

`string`

The name of the property to get.

##### idToUse?

`string`

The id of the instance to get the property.

#### Returns

`T` \| `undefined`

The value of the property. If the property is not found, returns undefined.

#### Default

```ts
this.id
```

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`getStorageProperty`](QuestStoredClass.md#getstorageproperty)

***

### migrateOldStorage()

> `protected` **migrateOldStorage**(`oldCategoryId?`): `void`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-BDpKUOTf.d.ts:37

#### Parameters

##### oldCategoryId?

`string`

#### Returns

`void`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`migrateOldStorage`](QuestStoredClass.md#migrateoldstorage)

***

### setStorageProperty()

> `protected` **setStorageProperty**(`propertyName`, `value`): `void`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-BDpKUOTf.d.ts:48

Update a property in the storage.

#### Parameters

##### propertyName

`string`

The name of the property to set.

##### value

`StorageElementType`

The value to set. If is undefined, the property will be removed from the storage.

#### Returns

`void`

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`setStorageProperty`](QuestStoredClass.md#setstorageproperty)

***

### start()

> **start**(`props`): `Promise`\<`void`\>

Defined in: [src/classes/quest/QuestStoredClass.ts:92](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L92)

Start the quest.

#### Parameters

##### props

[`OnRunProps`](../interfaces/OnRunProps.md)

The properties for the start stage. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`start`](QuestStoredClass.md#start)

***

### startCurrentStage()

> **startCurrentStage**(`props`): `Promise`\<`void`\>

Defined in: [src/classes/quest/QuestStoredClass.ts:171](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/classes/quest/QuestStoredClass.ts#L171)

Start the current stage. This is a system function, do not use it directly.

#### Parameters

##### props

[`OnRunProps`](../interfaces/OnRunProps.md)

The properties for the start stage. If you not want to pass any property, you can pass an {}.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`QuestStoredClass`](QuestStoredClass.md).[`startCurrentStage`](QuestStoredClass.md#startcurrentstage)
