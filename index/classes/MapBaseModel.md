[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / MapBaseModel

# Class: MapBaseModel

Defined in: [src/classes/navigation/MapBaseModel.ts:15](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/MapBaseModel.ts#L15)

The base model of a map. I suggest you extend this class to create your own map model.

## Example

```typescript
export const mainMap = new MapBaseModel('main_map', {
    name: 'Main Map',
    image: "https://image.jpg",
});
```

## Extends

- [`MapStoredClass`](MapStoredClass.md)

## Implements

- `MapBaseInternalInterface`

## Constructors

### Constructor

> **new MapBaseModel**(`id`, `props?`): `MapBaseModel`

Defined in: [src/classes/navigation/MapBaseModel.ts:20](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/MapBaseModel.ts#L20)

#### Parameters

##### id

`string`

The id of the map, it must be unique.

##### props?

[`MapBaseModelProps`](../interfaces/MapBaseModelProps.md) = `{}`

The properties of the map.

#### Returns

`MapBaseModel`

#### Overrides

[`MapStoredClass`](MapStoredClass.md).[`constructor`](MapStoredClass.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: node\_modules/@drincs/pixi-vn/dist/StoredClassModel-uMifeNzV.d.ts:41

Is id of the stored class. is unique for this class.

#### Implementation of

`MapBaseInternalInterface.id`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`id`](MapStoredClass.md#id)

## Accessors

### activities

#### Get Signature

> **get** **activities**(): [`ActivityInterface`](../interfaces/ActivityInterface.md)[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:176](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/NavigationAbstractClass.ts#L176)

The activities associated with this class, filtered based on their scheduling.

##### Returns

[`ActivityInterface`](../interfaces/ActivityInterface.md)[]

#### Implementation of

`MapBaseInternalInterface.activities`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`activities`](MapStoredClass.md#activities)

***

### activitiesIds

#### Get Signature

> **get** **activitiesIds**(): `string`[]

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:69](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/NavigationAbstractClass.ts#L69)

All the ids of the activities associated with this class. Compared to [activities](../interfaces/LocationInterface.md#activities), they are not filtered based on their scheduling.

##### Returns

`string`[]

#### Implementation of

`MapBaseInternalInterface.activitiesIds`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`activitiesIds`](MapStoredClass.md#activitiesids)

***

### image

#### Get Signature

> **get** **image**(): `string` \| `undefined`

Defined in: [src/classes/navigation/MapBaseModel.ts:42](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/MapBaseModel.ts#L42)

The image of the map.

##### Returns

`string` \| `undefined`

***

### locations

#### Get Signature

> **get** **locations**(): [`LocationInterface`](../interfaces/LocationInterface.md)[]

Defined in: [src/classes/navigation/MapStoredClass.ts:15](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/MapStoredClass.ts#L15)

Get all locations in the map.

##### Returns

[`LocationInterface`](../interfaces/LocationInterface.md)[]

The locations in the map.

#### Implementation of

`MapBaseInternalInterface.locations`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`locations`](MapStoredClass.md#locations)

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [src/classes/navigation/MapBaseModel.ts:31](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/MapBaseModel.ts#L31)

The name of the map.
If you set undefined, it will return the initial value of name.

##### Returns

`string`

#### Set Signature

> **set** **name**(`value`): `void`

Defined in: [src/classes/navigation/MapBaseModel.ts:34](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/MapBaseModel.ts#L34)

##### Parameters

###### value

`string` \| `undefined`

##### Returns

`void`

## Methods

### addActivity()

> **addActivity**(`activity`, `options?`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:72](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/NavigationAbstractClass.ts#L72)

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

`MapBaseInternalInterface.addActivity`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`addActivity`](MapStoredClass.md#addactivity)

***

### clearExpiredActivities()

> **clearExpiredActivities**(): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:149](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/NavigationAbstractClass.ts#L149)

Removes the useless activities.

#### Returns

`void`

#### Implementation of

`MapBaseInternalInterface.clearExpiredActivities`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`clearExpiredActivities`](MapStoredClass.md#clearexpiredactivities)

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

`MapBaseInternalInterface.getStorageProperty`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`getStorageProperty`](MapStoredClass.md#getstorageproperty)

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

`MapBaseInternalInterface.migrateOldStorage`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`migrateOldStorage`](MapStoredClass.md#migrateoldstorage)

***

### removeActivity()

> **removeActivity**(`activity`): `void`

Defined in: [src/classes/navigation/NavigationAbstractClass.ts:134](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/classes/navigation/NavigationAbstractClass.ts#L134)

Disconnects the activity from the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](../interfaces/ActivityInterface.md)

The activity to disconnect from the class.

#### Returns

`void`

#### Implementation of

`MapBaseInternalInterface.removeActivity`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`removeActivity`](MapStoredClass.md#removeactivity)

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

`MapBaseInternalInterface.setStorageProperty`

#### Inherited from

[`MapStoredClass`](MapStoredClass.md).[`setStorageProperty`](MapStoredClass.md#setstorageproperty)
