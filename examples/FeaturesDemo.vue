<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';

import { ULabel } from '@uilo/kit-label';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">默认尺寸</h3>
      <div class="example-row">
        <ULabel text="小号" size="sm" />
        <ULabel text="默认" size="md" />
        <ULabel text="大号" size="lg" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">关联输入框</h3>
      <ULabel html-for="label-input" text="用户名" required />
      <UInput id="label-input" placeholder="点击标签会聚焦此输入框" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">后缀与自定义必填标记</h3>
      <ULabel text="邮箱" label-suffix="：" required required-mark="必填" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用与无效状态</h3>
      <div class="example-row">
        <ULabel text="只读字段" disabled />
        <ULabel text="校验失败" invalid required />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义内容</h3>
      <ULabel>
        <UIcon name="user" size="sm" aria-hidden="true" />
        自定义标签内容
      </ULabel>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.example-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
