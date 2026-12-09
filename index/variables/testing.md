[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / testing

# Variable: testing

> `const` **testing**: `object`

Defined in: [src/testing.ts:138](https://github.com/DRincs-Productions/nqtr/blob/ef59b7d5708c0cc83987ac20a6a228001e4d08db/src/testing.ts#L138)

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
