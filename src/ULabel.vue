<script lang="ts">
/**
 * 标签尺寸。
 * @en Label size.
 */
export type LabelSize = 'sm' | 'md' | 'lg';

/** 标签属性。 */
export interface Props {
  /** 标签文本；使用默认插槽时忽略。 */
  text?: string;
  /** 关联的控件 id。 */
  htmlFor?: string;
  /**
   * 是否必填。
   * @default false
   */
  required?: boolean;
  /**
   * 文字尺寸。
   * @default 'md'
   */
  size?: LabelSize;
}

/** 标签插槽。 */
export interface Slots {
  /** 标签内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';

const props = withDefaults(defineProps<Props>(), {
  text: '',
  required: false,
});
const size = useComponentSize(props, ['sm', 'md', 'lg']);
defineSlots<Slots>();
</script>

<template>
  <label class="u-label" :class="`u-label--${size}`" :for="htmlFor">
    <slot>{{ text }}</slot>
    <span v-if="required" class="u-label__required" aria-hidden="true">*</span>
  </label>
</template>

<style scoped>
.u-label {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-label--sm {
  font-size: var(--uilo-font-size-12);
}

.u-label--md {
  font-size: var(--uilo-font-size-13);
}

.u-label--lg {
  font-size: var(--uilo-font-size-14);
}

.u-label__required {
  color: var(--uilo-color-state-danger);
}
</style>
