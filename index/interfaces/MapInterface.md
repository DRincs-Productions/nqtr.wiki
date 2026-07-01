[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / MapInterface

# Interface: MapInterface

Defined in: [src/interface/navigation/MapInterface.ts:4](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/MapInterface.ts#L4)

## Extends

- `MapBaseInternalInterface`

## Properties

### activities

> **activities**: [`ActivityInterface`](ActivityInterface.md)[]

Defined in: [src/interface/navigation/NavigationAbstractClass.ts:31](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/NavigationAbstractClass.ts#L31)

The activities associated with this class, filtered based on their scheduling.

#### Inherited from

`MapBaseInternalInterface.activities`

***

### activitiesIds

> `readonly` **activitiesIds**: `string`[]

Defined in: [src/interface/navigation/NavigationAbstractClass.ts:27](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/NavigationAbstractClass.ts#L27)

All the ids of the activities associated with this class. Compared to [activities](LocationInterface.md#activities), they are not filtered based on their scheduling.

#### Inherited from

`MapBaseInternalInterface.activitiesIds`

***

### id

> `readonly` **id**: `string`

Defined in: [src/interface/navigation/MapInterface.ts:10](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/MapInterface.ts#L10)

The id of the map.

#### Inherited from

`MapBaseInternalInterface.id`

***

### locations

> `readonly` **locations**: [`LocationInterface`](LocationInterface.md)[]

Defined in: [src/interface/navigation/MapInterface.ts:15](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/MapInterface.ts#L15)

Get all locations in the map.

#### Returns

The locations in the map.

#### Inherited from

`MapBaseInternalInterface.locations`

## Methods

### addActivity()

> **addActivity**(`activity`, `options?`): `void`

Defined in: [src/interface/navigation/NavigationAbstractClass.ts:13](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/NavigationAbstractClass.ts#L13)

Connects the activity to the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](ActivityInterface.md)

The activity to connect to the class.

##### options?

[`ActiveScheduling`](ActiveScheduling.md)

#### Returns

`void`

#### Inherited from

`MapBaseInternalInterface.addActivity`

***

### clearExpiredActivities()

> **clearExpiredActivities**(): `void`

Defined in: [src/interface/navigation/NavigationAbstractClass.ts:23](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/NavigationAbstractClass.ts#L23)

Removes the useless activities.

#### Returns

`void`

#### Inherited from

`MapBaseInternalInterface.clearExpiredActivities`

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

`MapBaseInternalInterface.getStorageProperty`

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

`MapBaseInternalInterface.migrateOldStorage`

***

### removeActivity()

> **removeActivity**(`activity`): `void`

Defined in: [src/interface/navigation/NavigationAbstractClass.ts:19](https://github.com/DRincs-Productions/nqtr/blob/1ab67609ab98d96c6ed59b707aefe6f355297cb6/src/interface/navigation/NavigationAbstractClass.ts#L19)

Disconnects the activity from the class.

#### Parameters

##### activity

`string` \| [`ActivityInterface`](ActivityInterface.md)

The activity to disconnect from the class.

#### Returns

`void`

#### Inherited from

`MapBaseInternalInterface.removeActivity`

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

`MapBaseInternalInterface.setStorageProperty`
