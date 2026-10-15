[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / RoomStoredClass

# Class: RoomStoredClass

Defined in: [src/classes/navigation/RoomStoredClass.ts:19](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L19)

## Extends

- `default`

## Extended by

- [`RoomBaseModel`](RoomBaseModel.md)

## Implements

- `RoomBaseInternalInterface`

## Constructors

### Constructor

> **new RoomStoredClass**(`id`, `location`, `activities?`): `RoomStoredClass`

Defined in: [src/classes/navigation/RoomStoredClass.ts:24](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L24)

#### Parameters

##### id

`string`

##### location

[`LocationInterface`](../interfaces/LocationInterface.md)

The location where the room is.

##### activities?

(`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md))[] \| \{ `activities`: (`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md))[]; `routine`: (`string` \| [`CommitmentInterface`](../interfaces/CommitmentInterface.md))[]; \} = `[]`

#### Returns

`RoomStoredClass`

#### Overrides

`NavigationAbstractClass.constructor`

## Properties

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:41

Is id of the stored class. is unique for this class.

#### Implementation of

`RoomBaseInternalInterface.id`

#### Inherited from

`NavigationAbstractClass.id`

## Accessors

### activities

#### Get Signature

> **get** **activities**(): [`ActivityInterface`](../interfaces/ActivityInterface.md)[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:176](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/NavigationAbstractClass.ts#L176)

The activities associated with this class, filtered based on their scheduling.

##### Returns

[`ActivityInterface`](../interfaces/ActivityInterface.md)[]

#### Implementation of

`RoomBaseInternalInterface.activities`

#### Inherited from

`NavigationAbstractClass.activities`

***

### activitiesIds

#### Get Signature

> **get** **activitiesIds**(): `string`[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:69](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/NavigationAbstractClass.ts#L69)

All the ids of the activities associated with this class. Compared to [activities](../interfaces/LocationInterface.md#activities), they are not filtered based on their scheduling.

##### Returns

`string`[]

#### Implementation of

`RoomBaseInternalInterface.activitiesIds`

#### Inherited from

`NavigationAbstractClass.activitiesIds`

***

### automaticFunctions

#### Get Signature

> **get** **automaticFunctions**(): [`OnRunAsyncFunction`](../type-aliases/OnRunAsyncFunction.md)[]

Defined in: [src/classes/navigation/RoomStoredClass.ts:103](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L103)

Get the functions that will be executed when the room is visited.

##### Returns

[`OnRunAsyncFunction`](../type-aliases/OnRunAsyncFunction.md)[]

#### Implementation of

`RoomBaseInternalInterface.automaticFunctions`

***

### characters

#### Get Signature

> **get** **characters**(): `CharacterInterface`[]

Defined in: [src/classes/navigation/RoomStoredClass.ts:96](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L96)

Get the characters in the room.

##### Returns

`CharacterInterface`[]

#### Implementation of

`RoomBaseInternalInterface.characters`

***

### location

#### Get Signature

> **get** **location**(): [`LocationInterface`](../interfaces/LocationInterface.md)

Defined in: [src/classes/navigation/RoomStoredClass.ts:92](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L92)

The location where the room is.

##### Returns

[`LocationInterface`](../interfaces/LocationInterface.md)

#### Implementation of

`RoomBaseInternalInterface.location`

***

### routine

#### Get Signature

> **get** **routine**(): [`CommitmentInterface`](../interfaces/CommitmentInterface.md)[]

Defined in: [src/classes/navigation/RoomStoredClass.ts:48](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L48)

Get the character commitments of the room.

##### Returns

[`CommitmentInterface`](../interfaces/CommitmentInterface.md)[]

#### Implementation of

`RoomBaseInternalInterface.routine`

## Methods

### addActivity()

> **addActivity**(`activity`, `options?`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:72](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/NavigationAbstractClass.ts#L72)

Connects the activity to the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md)

The activity to connect to the class.

##### options?

[`ActiveScheduling`](../interfaces/ActiveScheduling.md) = `{}`

#### Returns

`void`

#### Implementation of

`RoomBaseInternalInterface.addActivity`

#### Inherited from

`NavigationAbstractClass.addActivity`

***

### addCommitment()

> **addCommitment**(`commitment`, `options?`): `void`

Defined in: [src/classes/navigation/RoomStoredClass.ts:51](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L51)

Connects the commitment to the class.

#### Parameters

##### commitment

`string` \| [`CommitmentInterface`](../interfaces/CommitmentInterface.md)

The commitment to connect to the class.

##### options?

[`ActiveScheduling`](../interfaces/ActiveScheduling.md) = `{}`

#### Returns

`void`

#### Implementation of

`RoomBaseInternalInterface.addCommitment`

***

### clearExpiredActivities()

> **clearExpiredActivities**(): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:149](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/NavigationAbstractClass.ts#L149)

Removes the useless activities.

#### Returns

`void`

#### Implementation of

`RoomBaseInternalInterface.clearExpiredActivities`

#### Inherited from

`NavigationAbstractClass.clearExpiredActivities`

***

### getStorageProperty()

> `protected` **getStorageProperty**\<`T`\>(`propertyName`, `idToUse?`): `T` \| `undefined`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:56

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

#### Implementation of

`RoomBaseInternalInterface.getStorageProperty`

#### Inherited from

`NavigationAbstractClass.getStorageProperty`

***

### migrateOldStorage()

> `protected` **migrateOldStorage**(`oldCategoryId?`): `void`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:37

#### Parameters

##### oldCategoryId?

`string`

#### Returns

`void`

#### Implementation of

`RoomBaseInternalInterface.migrateOldStorage`

#### Inherited from

`NavigationAbstractClass.migrateOldStorage`

***

### removeActivity()

> **removeActivity**(`activity`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:134](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/NavigationAbstractClass.ts#L134)

Disconnects the activity from the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md)

The activity to disconnect from the class.

#### Returns

`void`

#### Implementation of

`RoomBaseInternalInterface.removeActivity`

#### Inherited from

`NavigationAbstractClass.removeActivity`

***

### removeCommitment()

> **removeCommitment**(`commitment`): `void`

Defined in: [src/classes/navigation/RoomStoredClass.ts:88](https://github.com/DRincs-Productions/nqtr/blob/357efbbc4b517c088ebbe153bfa5f57576c72152/src/classes/navigation/RoomStoredClass.ts#L88)

Disconnects the commitment from the class.

#### Parameters

##### commitment

`string` \| [`CommitmentInterface`](../interfaces/CommitmentInterface.md)

The commitment to disconnect from the class.

#### Returns

`void`

#### Implementation of

`RoomBaseInternalInterface.removeCommitment`

***

### setStorageProperty()

> `protected` **setStorageProperty**\<`T`\>(`propertyName`, `value`): `void`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:49

Update a property in the storage.

#### Type Parameters

##### T

`T`

The type of the value to set. (Deprecated, it is not necessary to specify the type of the value, it will be inferred from the value)

#### Parameters

##### propertyName

`string`

The name of the property to set.

##### value

`StorageElementType`

The value to set. If is undefined, the property will be removed from the storage.

#### Returns

`void`

#### Implementation of

`RoomBaseInternalInterface.setStorageProperty`

#### Inherited from

`NavigationAbstractClass.setStorageProperty`
