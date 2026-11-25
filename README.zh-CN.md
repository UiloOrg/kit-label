# ULabel 标签

[English](https://github.com/UiloOrg/kit-label/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

表单字段的说明标签。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-label](https://github.com/UiloOrg/kit-label)

## 安装

```bash
pnpm add @uilo/kit-label
```

## 使用

```vue
<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';

const id = 'demo-name';
</script>

<template>
  <ULabel :html-for="id" text="名称" required />
</template>
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：关联与自定义内容

## API

### 属性

| 属性        | 类型        | 默认值  | 说明                           |
| ----------- | ----------- | ------- | ------------------------------ |
| `text?`     | `string`    | `—`     | 标签文本；使用默认插槽时忽略。 |
| `htmlFor?`  | `string`    | `—`     | 关联的控件 id。                |
| `required?` | `boolean`   | `false` | 是否必填。                     |
| `size?`     | `LabelSize` | `'md'`  | 文字尺寸。                     |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `default` | —    | 标签内容。 |

### 类型定义

#### `LabelSize`

标签尺寸。

```ts
'sm' | 'md' | 'lg';
```
