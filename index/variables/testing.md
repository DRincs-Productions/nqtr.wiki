[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / testing

# Variable: testing

> `const` **testing**: `object`

Defined in: [src/testing.ts:138](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/testing.ts#L138)

Opt-in browser testing bridge. Keep props and overrides fresh in the application.

## Type Declaration

### disable

> **disable**: () => `void`

#### Returns

`void`

### enable

> **enable**: (`options?`) => [`NqtrTestingAPI`](../interfaces/NqtrTestingAPI.md)

#### Parameters

##### options?

###### windowKey?

`string`

#### Returns

[`NqtrTestingAPI`](../interfaces/NqtrTestingAPI.md)

### isEnabled

> **isEnabled**: () => `boolean`

#### Returns

`boolean`

### setActions()

> **setActions**(`value`): `void`

#### Parameters

##### value

`Partial`\<[`NqtrTestingActions`](../interfaces/NqtrTestingActions.md)\>

#### Returns

`void`

### setProps()

> **setProps**(`value`): `void`

#### Parameters

##### value

[`OnRunProps`](../interfaces/OnRunProps.md)

#### Returns

`void`
