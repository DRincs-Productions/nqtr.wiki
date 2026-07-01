[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / RoomBaseModel

# Class: RoomBaseModel

Defined in: [src/classes/navigation/RoomBaseModel.ts:19](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L19)

The base model of a room. I suggest you extend this class to create your own room model.
**You must use the [RegisteredRooms.add](../namespaces/RegisteredRooms/functions/add.md) function to save the room in the registered rooms.**

## Example

```ts
export const mcRoom = new RoomBaseModel('mc_room', mcHome, {
    name: "MC Room",
    icon: "https://icon.jpg",
    image: "https://image.jpg",
})
RegisteredRooms.add(mcRoom)
```

## Extends

- [`RoomStoredClass`](RoomStoredClass.md)

## Constructors

### Constructor

> **new RoomBaseModel**(`id`, `location`, `props?`): `RoomBaseModel`

Defined in: [src/classes/navigation/RoomBaseModel.ts:25](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L25)

#### Parameters

##### id

`string`

The id of the room, it must be unique.

##### location

[`LocationInterface`](../interfaces/LocationInterface.md)

The location where the room is.

##### props?

[`RoomBaseModelProps`](../interfaces/RoomBaseModelProps.md) = `{}`

The properties of the room.

#### Returns

`RoomBaseModel`

#### Overrides

[`RoomStoredClass`](RoomStoredClass.md).[`constructor`](RoomStoredClass.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:41

Is id of the stored class. is unique for this class.

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`id`](RoomStoredClass.md#id)

## Accessors

### activities

#### Get Signature

> **get** **activities**(): [`ActivityInterface`](../interfaces/ActivityInterface.md)[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:176](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/NavigationAbstractClass.ts#L176)

The activities associated with this class, filtered based on their scheduling.

##### Returns

[`ActivityInterface`](../interfaces/ActivityInterface.md)[]

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`activities`](RoomStoredClass.md#activities)

***

### activitiesIds

#### Get Signature

> **get** **activitiesIds**(): `string`[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:69](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/NavigationAbstractClass.ts#L69)

All the ids of the activities associated with this class. Compared to [activities](../interfaces/LocationInterface.md#activities), they are not filtered based on their scheduling.

##### Returns

`string`[]

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`activitiesIds`](RoomStoredClass.md#activitiesids)

***

### automaticFunctions

#### Get Signature

> **get** **automaticFunctions**(): [`OnRunAsyncFunction`](../type-aliases/OnRunAsyncFunction.md)[]

Defined in: [src/classes/navigation/RoomStoredClass.ts:103](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomStoredClass.ts#L103)

Get the functions that will be executed when the room is visited.

##### Returns

[`OnRunAsyncFunction`](../type-aliases/OnRunAsyncFunction.md)[]

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`automaticFunctions`](RoomStoredClass.md#automaticfunctions)

***

### characters

#### Get Signature

> **get** **characters**(): `CharacterInterface`[]

Defined in: [src/classes/navigation/RoomStoredClass.ts:96](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomStoredClass.ts#L96)

Get the characters in the room.

##### Returns

`CharacterInterface`[]

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`characters`](RoomStoredClass.md#characters)

***

### disabled

#### Get Signature

> **get** **disabled**(): `boolean`

Defined in: [src/classes/navigation/RoomBaseModel.ts:61](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L61)

Whether is disabled. If it is a string, it is a Pixi'VN flag name.

##### Returns

`boolean`

#### Set Signature

> **set** **disabled**(`value`): `void`

Defined in: [src/classes/navigation/RoomBaseModel.ts:68](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L68)

##### Parameters

###### value

`string` \| `boolean`

##### Returns

`void`

***

### hidden

#### Get Signature

> **get** **hidden**(): `boolean`

Defined in: [src/classes/navigation/RoomBaseModel.ts:76](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L76)

Whether is hidden. If it is a string, it is a Pixi'VN flag name.

##### Returns

`boolean`

#### Set Signature

> **set** **hidden**(`value`): `void`

Defined in: [src/classes/navigation/RoomBaseModel.ts:83](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L83)

##### Parameters

###### value

`string` \| `boolean`

##### Returns

`void`

***

### icon

#### Get Signature

> **get** **icon**(): `string` \| `undefined`

Defined in: [src/classes/navigation/RoomBaseModel.ts:91](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L91)

The function for rendering the icon of the room.

##### Returns

`string` \| `undefined`

***

### image

#### Get Signature

> **get** **image**(): `string` \| `undefined`

Defined in: [src/classes/navigation/RoomBaseModel.ts:53](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L53)

The image of the room.

##### Returns

`string` \| `undefined`

***

### location

#### Get Signature

> **get** **location**(): [`LocationInterface`](../interfaces/LocationInterface.md)

Defined in: [src/classes/navigation/RoomStoredClass.ts:92](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomStoredClass.ts#L92)

The location where the room is.

##### Returns

[`LocationInterface`](../interfaces/LocationInterface.md)

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`location`](RoomStoredClass.md#location)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/classes/navigation/RoomBaseModel.ts:42](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L42)

The name.
If you set undefined, it will return the initial value of name.

##### Returns

`string`

#### Set Signature

> **set** **name**(`value`): `void`

Defined in: [src/classes/navigation/RoomBaseModel.ts:45](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomBaseModel.ts#L45)

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### routine

#### Get Signature

> **get** **routine**(): [`CommitmentInterface`](../interfaces/CommitmentInterface.md)[]

Defined in: [src/classes/navigation/RoomStoredClass.ts:48](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomStoredClass.ts#L48)

Get the character commitments of the room.

##### Returns

[`CommitmentInterface`](../interfaces/CommitmentInterface.md)[]

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`routine`](RoomStoredClass.md#routine)

## Methods

### addActivity()

> **addActivity**(`activity`, `options?`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:72](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/NavigationAbstractClass.ts#L72)

Connects the activity to the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md)

The activity to connect to the class.

##### options?

[`ActiveScheduling`](../interfaces/ActiveScheduling.md) = `{}`

#### Returns

`void`

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`addActivity`](RoomStoredClass.md#addactivity)

***

### addCommitment()

> **addCommitment**(`commitment`, `options?`): `void`

Defined in: [src/classes/navigation/RoomStoredClass.ts:51](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomStoredClass.ts#L51)

Connects the commitment to the class.

#### Parameters

##### commitment

`string` \| [`CommitmentInterface`](../interfaces/CommitmentInterface.md)

The commitment to connect to the class.

##### options?

[`ActiveScheduling`](../interfaces/ActiveScheduling.md) = `{}`

#### Returns

`void`

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`addCommitment`](RoomStoredClass.md#addcommitment)

***

### clearExpiredActivities()

> **clearExpiredActivities**(): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:149](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/NavigationAbstractClass.ts#L149)

Removes the useless activities.

#### Returns

`void`

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`clearExpiredActivities`](RoomStoredClass.md#clearexpiredactivities)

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

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`getStorageProperty`](RoomStoredClass.md#getstorageproperty)

***

### migrateOldStorage()

> `protected` **migrateOldStorage**(`oldCategoryId?`): `void`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:37

#### Parameters

##### oldCategoryId?

`string`

#### Returns

`void`

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`migrateOldStorage`](RoomStoredClass.md#migrateoldstorage)

***

### removeActivity()

> **removeActivity**(`activity`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:134](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/NavigationAbstractClass.ts#L134)

Disconnects the activity from the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md)

The activity to disconnect from the class.

#### Returns

`void`

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`removeActivity`](RoomStoredClass.md#removeactivity)

***

### removeCommitment()

> **removeCommitment**(`commitment`): `void`

Defined in: [src/classes/navigation/RoomStoredClass.ts:88](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/classes/navigation/RoomStoredClass.ts#L88)

Disconnects the commitment from the class.

#### Parameters

##### commitment

`string` \| [`CommitmentInterface`](../interfaces/CommitmentInterface.md)

The commitment to disconnect from the class.

#### Returns

`void`

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`removeCommitment`](RoomStoredClass.md#removecommitment)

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

#### Inherited from

[`RoomStoredClass`](RoomStoredClass.md).[`setStorageProperty`](RoomStoredClass.md#setstorageproperty)
