# ULabel 标签

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

表单字段的说明标签。

- 分类：表单
- 起始版本：0.1.0
- 文档：[label](../../../docs/components/label.md)

## 安装

```bash
pnpm add @uilo/kit-label
```

按需引入样式：

```ts
import '@uilo/kit-label/style.css';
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

## API

### 属性

| 属性        | 类型        | 默认值  | 说明                           |
| ----------- | ----------- | ------- | ------------------------------ |
| `text?`     | `string`    | `—`     | 标签文本；使用默认插槽时忽略。 |
| `htmlFor?`  | `string`    | `—`     | 关联的控件 id。                |
| `required?` | `boolean`   | `false` | 是否必填。                     |
| `size?`     | `LabelSize` | `'md'`  | 文字尺寸。                     |

### 插槽

| 插槽      | 说明       |
| --------- | ---------- |
| `default` | 标签内容。 |

## 示例

- `BasicDemo.vue`：基础用法
