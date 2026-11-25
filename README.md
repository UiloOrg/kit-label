# ULabel Label

English | [简体中文](https://github.com/UiloOrg/kit-label/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Label for a form field.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-label](https://github.com/UiloOrg/kit-label)

## Install

```bash
pnpm add @uilo/kit-label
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Association and custom content

## API

### Props

| Prop        | Type        | Default | Description            |
| ----------- | ----------- | ------- | ---------------------- |
| `text?`     | `string`    | `—`     | Label text.            |
| `htmlFor?`  | `string`    | `—`     | Associated control id. |
| `required?` | `boolean`   | `false` | Whether required.      |
| `size?`     | `LabelSize` | `'md'`  | Text size.             |

### Slots

| Slot      | Payload | Description    |
| --------- | ------- | -------------- |
| `default` | —       | Label content. |

### Type definitions

#### `LabelSize`

标签尺寸。

```ts
'sm' | 'md' | 'lg';
```
