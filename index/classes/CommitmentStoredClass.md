[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / CommitmentStoredClass

# Class: CommitmentStoredClass

Defined in: [src/classes/activity/CommitmentStoredClass.ts:37](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L37)

## Extends

- [`ActivityStoredClass`](ActivityStoredClass.md)\<[`CommitmentInterface`](../interfaces/CommitmentInterface.md)\>

## Extended by

- [`CommitmentBaseModel`](CommitmentBaseModel.md)

## Implements

- `CommitmentBaseInternalInterface`

## Constructors

### Constructor

> **new CommitmentStoredClass**(`id`, `characters`, `onRun`, `props`): `CommitmentStoredClass`

Defined in: [src/classes/activity/CommitmentStoredClass.ts:41](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L41)

#### Parameters

##### id

`string`

##### characters

(`string` \| `CharacterInterface`)[]

##### onRun

[`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`CommitmentInterface`](../interfaces/CommitmentInterface.md)\> \| `undefined`

##### props

[`CommitmentStoredClassProps`](../interfaces/CommitmentStoredClassProps.md)

#### Returns

`CommitmentStoredClass`

#### Overrides

[`ActivityStoredClass`](ActivityStoredClass.md).[`constructor`](ActivityStoredClass.md#constructor)

## Properties

### \_onRun

> `protected` `readonly` **\_onRun**: [`OnRunEvent`](../type-aliases/OnRunEvent.md)\<[`CommitmentInterface`](../interfaces/CommitmentInterface.md)\>

Defined in: [src/classes/activity/ActivityStoredClass.ts:19](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/ActivityStoredClass.ts#L19)

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`_onRun`](ActivityStoredClass.md#_onrun)

***

### characters

> `readonly` **characters**: `CharacterInterface`[]

Defined in: [src/classes/activity/CommitmentStoredClass.ts:68](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L68)

The character or characters that are in the commitment and so in the room.

#### Implementation of

`CommitmentBaseInternalInterface.characters`

***

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-BDpKUOTf.d.ts:41

Is id of the stored class. is unique for this class.

#### Implementation of

`CommitmentBaseInternalInterface.id`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`id`](ActivityStoredClass.md#id)

***

### runOptions?

> `optional` **runOptions?**: `CommitmentRunOptions`

Defined in: [src/classes/activity/CommitmentStoredClass.ts:114](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L114)

Options for [run](#run).

## Accessors

### dateScheduling

#### Get Signature

> **get** **dateScheduling**(): [`DateSchedulingInterface`](../interfaces/DateSchedulingInterface.md) \| `undefined`

Defined in: [src/classes/activity/ActivityStoredClass.ts:34](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/ActivityStoredClass.ts#L34)

Used to schedule what date it will be added and removed.

##### Returns

[`DateSchedulingInterface`](../interfaces/DateSchedulingInterface.md) \| `undefined`

#### Implementation of

`CommitmentBaseInternalInterface.dateScheduling`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`dateScheduling`](ActivityStoredClass.md#datescheduling)

***

### executionType

#### Get Signature

> **get** **executionType**(): [`ExecutionType`](../type-aliases/ExecutionType.md)

Defined in: [src/classes/activity/CommitmentStoredClass.ts:70](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L70)

Execution type. If is "automatic" the onRun() runned automatically when the palayer is in the room. If is "interaction" the player must interact with the character to run the onRun() function.
If you set "automatic" remember to remove the commitment when it is no longer needed, because otherwise it repeats itself every time.

##### Returns

[`ExecutionType`](../type-aliases/ExecutionType.md)

#### Set Signature

> **set** **executionType**(`value`): `void`

Defined in: [src/classes/activity/CommitmentStoredClass.ts:73](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L73)

Execution type. If is "automatic" the onRun() runned automatically when the palayer is in the room. If is "interaction" the player must interact with the character to run the onRun() function.
If you set "automatic" remember to remove the commitment when it is no longer needed, because otherwise it repeats itself every time.

##### Parameters

###### value

[`ExecutionType`](../type-aliases/ExecutionType.md)

##### Returns

`void`

#### Implementation of

`CommitmentBaseInternalInterface.executionType`

***

### expired

#### Get Signature

> **get** **expired**(): `boolean`

Defined in: [src/classes/activity/ActivityStoredClass.ts:48](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/ActivityStoredClass.ts#L48)

Whether the activity/commitment is a deadline, so it will then be removed or hidden.

It **depends only on the date**, not the time. So if you set { dateScheduling: { from: 0, to: 3 }, timeSlot { from: 10, to: 20 } } the activity/commitment hidden or deleted on date 3 at 0.

##### Returns

`boolean`

#### Implementation of

`CommitmentBaseInternalInterface.expired`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`expired`](ActivityStoredClass.md#expired)

***

### priority

#### Get Signature

> **get** **priority**(): `number`

Defined in: [src/classes/activity/CommitmentStoredClass.ts:77](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L77)

The priority. The higher the number, the higher the priority.
To ensure that a character is not in 2 places at the same time, if there are 2 or more valid commits at the same time and with the same character, the one with the highest priority will be chosen.

##### Returns

`number`

#### Set Signature

> **set** **priority**(`value`): `void`

Defined in: [src/classes/activity/CommitmentStoredClass.ts:80](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L80)

The priority. The higher the number, the higher the priority.
To ensure that a character is not in 2 places at the same time, if there are 2 or more valid commits at the same time and with the same character, the one with the highest priority will be chosen.

##### Parameters

###### value

`number`

##### Returns

`void`

#### Implementation of

`CommitmentBaseInternalInterface.priority`

***

### run

#### Get Signature

> **get** **run**(): (`props`, `options?`) => `Promise`\<`any`\>

Defined in: [src/classes/activity/CommitmentStoredClass.ts:123](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L123)

Executes the commitment's `onRun` callback.

##### Returns

(`props`, `options?`) => `Promise`\<`any`\>

#### Implementation of

`CommitmentBaseInternalInterface.run`

#### Overrides

[`ActivityStoredClass`](ActivityStoredClass.md).[`run`](ActivityStoredClass.md#run)

***

### timeSlot

#### Get Signature

> **get** **timeSlot**(): [`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md)[] \| `undefined`

Defined in: [src/classes/activity/ActivityStoredClass.ts:29](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/ActivityStoredClass.ts#L29)

Time slot in which activity/commitment will be active.

##### Returns

[`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md) \| [`TimeSchedulingInterface`](../interfaces/TimeSchedulingInterface.md)[] \| `undefined`

#### Implementation of

`CommitmentBaseInternalInterface.timeSlot`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`timeSlot`](ActivityStoredClass.md#timeslot)

## Methods

### addTempHistoryItem()

> `protected` **addTempHistoryItem**(): `Promise`\<`void`\>

Defined in: [src/classes/activity/CommitmentStoredClass.ts:83](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/CommitmentStoredClass.ts#L83)

#### Returns

`Promise`\<`void`\>

#### Overrides

[`ActivityStoredClass`](ActivityStoredClass.md).[`addTempHistoryItem`](ActivityStoredClass.md#addtemphistoryitem)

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

[`ActivityStoredClass`](ActivityStoredClass.md).[`getStorageProperty`](ActivityStoredClass.md#getstorageproperty)

***

### isActive()

> **isActive**(`options?`): `boolean`

Defined in: [src/classes/activity/ActivityStoredClass.ts:55](https://github.com/DRincs-Productions/nqtr/blob/656decf9efa4689203d8fafae58231fd930a2b64/src/classes/activity/ActivityStoredClass.ts#L55)

Whether the activity/commitment is active, so it will be shown in the routine and can be runned.

#### Parameters

##### options?

[`ActiveScheduling`](../interfaces/ActiveScheduling.md) = `{}`

The options to check if the activity/commitment is active.

#### Returns

`boolean`

#### Implementation of

`CommitmentBaseInternalInterface.isActive`

#### Inherited from

[`ActivityStoredClass`](ActivityStoredClass.md).[`isActive`](ActivityStoredClass.md#isactive)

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

[`ActivityStoredClass`](ActivityStoredClass.md).[`migrateOldStorage`](ActivityStoredClass.md#migrateoldstorage)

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

[`ActivityStoredClass`](ActivityStoredClass.md).[`setStorageProperty`](ActivityStoredClass.md#setstorageproperty)
