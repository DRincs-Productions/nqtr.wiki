[**@drincs/nqtr**](../../index.md)

***

[@drincs/nqtr](../../modules.md) / [index](../index.md) / OnRunProps

# Interface: OnRunProps

Defined in: [src/types/OnRunEvent.ts:21](https://github.com/DRincs-Productions/nqtr/blob/d5c4aefa1884ddacb1005182ed6cf502f0b74bbd/src/types/OnRunEvent.ts#L21)

Object passed to the functions triggered by the system (e.g. [OnRunEvent](../type-aliases/OnRunEvent.md)),
allowing you to customize and access properties inside them.

By default it is an empty interface. You can override it in your `.d.ts` file
(module augmentation) to specify the required properties.

## Example

```ts title="nqtr.d.ts"
import "@drincs/nqtr";

declare module "@drincs/nqtr" {
    interface OnRunProps {
        navigate: (route: string) => void;
    }
}
```
