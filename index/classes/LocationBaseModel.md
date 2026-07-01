[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / LocationBaseModel

# Class: LocationBaseModel

Defined in: [src/classes/navigation/LocationBaseModel.ts:16](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L16)

The base model of a location. I suggest you extend this class to create your own location model.

## Example

```typescript
export const mcHome = new LocationBaseModel('mc_home', mainMap, {
    name: 'MC Home',
    icon: "https://icon.jpg",
});
```

## Extends

- [`LocationStoredClass`](LocationStoredClass.md)

## Implements

- `LocationInternalInterface`

## Constructors

### Constructor

> **new LocationBaseModel**(`id`, `map`, `props?`): `LocationBaseModel`

Defined in: [src/classes/navigation/LocationBaseModel.ts:25](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L25)

#### Parameters

##### id

`string`

The id of the location, it must be unique.

##### map

[`MapInterface`](../interfaces/MapInterface.md)

The map where the location is.

##### props?

[`LocationBaseModelProps`](../interfaces/LocationBaseModelProps.md) = `{}`

The properties of the location.

#### Returns

`LocationBaseModel`

#### Overrides

[`LocationStoredClass`](LocationStoredClass.md).[`constructor`](LocationStoredClass.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:41

Is id of the stored class. is unique for this class.

#### Implementation of

`LocationInternalInterface.id`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`id`](LocationStoredClass.md#id)

## Accessors

### activities

#### Get Signature

> **get** **activities**(): [`ActivityInterface`](../interfaces/ActivityInterface.md)[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:176](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/NavigationAbstractClass.ts#L176)

The activities associated with this class, filtered based on their scheduling.

##### Returns

[`ActivityInterface`](../interfaces/ActivityInterface.md)[]

#### Implementation of

`LocationInternalInterface.activities`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`activities`](LocationStoredClass.md#activities)

***

### activitiesIds

#### Get Signature

> **get** **activitiesIds**(): `string`[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:69](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/NavigationAbstractClass.ts#L69)

All the ids of the activities associated with this class. Compared to [activities](../interfaces/LocationInterface.md#activities), they are not filtered based on their scheduling.

##### Returns

`string`[]

#### Implementation of

`LocationInternalInterface.activitiesIds`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`activitiesIds`](LocationStoredClass.md#activitiesids)

***

### disabled

#### Get Signature

> **get** **disabled**(): `boolean`

Defined in: [src/classes/navigation/LocationBaseModel.ts:49](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L49)

Whether is disabled. If it is a string, it is a Pixi'VN flag name.

##### Returns

`boolean`

#### Set Signature

> **set** **disabled**(`value`): `void`

Defined in: [src/classes/navigation/LocationBaseModel.ts:56](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L56)

##### Parameters

###### value

`string` \| `boolean`

##### Returns

`void`

***

### hidden

#### Get Signature

> **get** **hidden**(): `boolean`

Defined in: [src/classes/navigation/LocationBaseModel.ts:64](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L64)

Whether is hidden. If it is a string, it is a Pixi'VN flag name.

##### Returns

`boolean`

#### Set Signature

> **set** **hidden**(`value`): `void`

Defined in: [src/classes/navigation/LocationBaseModel.ts:71](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L71)

##### Parameters

###### value

`string` \| `boolean`

##### Returns

`void`

***

### icon

#### Get Signature

> **get** **icon**(): `string` \| `undefined`

Defined in: [src/classes/navigation/LocationBaseModel.ts:79](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L79)

The icon of the location.

##### Returns

`string` \| `undefined`

***

### map

#### Get Signature

> **get** **map**(): [`MapInterface`](../interfaces/MapInterface.md)

Defined in: [src/classes/navigation/LocationStoredClass.ts:22](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationStoredClass.ts#L22)

The map where the location is.

##### Returns

[`MapInterface`](../interfaces/MapInterface.md)

#### Implementation of

`LocationInternalInterface.map`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`map`](LocationStoredClass.md#map)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/classes/navigation/LocationBaseModel.ts:38](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L38)

The name of the location.
If you set undefined, it will return the initial value of name.

##### Returns

`string`

#### Set Signature

> **set** **name**(`value`): `void`

Defined in: [src/classes/navigation/LocationBaseModel.ts:41](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationBaseModel.ts#L41)

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

***

### rooms

#### Get Signature

> **get** **rooms**(): [`RoomInterface`](../interfaces/RoomInterface.md)[]

Defined in: [src/classes/navigation/LocationStoredClass.ts:26](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/LocationStoredClass.ts#L26)

Get all rooms in the location.

##### Returns

[`RoomInterface`](../interfaces/RoomInterface.md)[]

The rooms in the location.

#### Implementation of

`LocationInternalInterface.rooms`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`rooms`](LocationStoredClass.md#rooms)

## Methods

### addActivity()

> **addActivity**(`activity`, `options?`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:72](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/NavigationAbstractClass.ts#L72)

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

`LocationInternalInterface.addActivity`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`addActivity`](LocationStoredClass.md#addactivity)

***

### clearExpiredActivities()

> **clearExpiredActivities**(): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:149](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/NavigationAbstractClass.ts#L149)

Removes the useless activities.

#### Returns

`void`

#### Implementation of

`LocationInternalInterface.clearExpiredActivities`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`clearExpiredActivities`](LocationStoredClass.md#clearexpiredactivities)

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

`LocationInternalInterface.getStorageProperty`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`getStorageProperty`](LocationStoredClass.md#getstorageproperty)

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

`LocationInternalInterface.migrateOldStorage`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`migrateOldStorage`](LocationStoredClass.md#migrateoldstorage)

***

### removeActivity()

> **removeActivity**(`activity`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:134](https://github.com/DRincs-Productions/nqtr/blob/08e4514a78064e151b4c2db0972abaf6aefff32f/src/classes/navigation/NavigationAbstractClass.ts#L134)

Disconnects the activity from the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md)

The activity to disconnect from the class.

#### Returns

`void`

#### Implementation of

`LocationInternalInterface.removeActivity`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`removeActivity`](LocationStoredClass.md#removeactivity)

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

`LocationInternalInterface.setStorageProperty`

#### Inherited from

[`LocationStoredClass`](LocationStoredClass.md).[`setStorageProperty`](LocationStoredClass.md#setstorageproperty)
