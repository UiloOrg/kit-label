# ULabel Label

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Label for a form field.

- Category：Form
- Since：0.1.0
- Docs：[label](../../../docs/en/components/label.md)

## Install

```bash
pnpm add @uilo/kit-label
```

Import styles：

```ts
import '@uilo/kit-label/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';

const id = 'demo-name';
</script>

<template>
  <ULabel :html-for="id" text="Name" required />
</template>
```

## API

### Props

| Prop        | Type        | Default | Description            |
| ----------- | ----------- | ------- | ---------------------- |
| `text?`     | `string`    | `—`     | Label text.            |
| `htmlFor?`  | `string`    | `—`     | Associated control id. |
| `required?` | `boolean`   | `false` | Whether required.      |
| `size?`     | `LabelSize` | `'md'`  | Text size.             |

### Slots

| Slot      | Description    |
| --------- | -------------- |
| `default` | Label content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
