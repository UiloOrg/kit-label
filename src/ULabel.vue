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
  /** 标签后缀，例如冒号。 */
  labelSuffix?: string;
  /**
   * 是否必填。
   * @default false
   */
  required?: boolean;
  /** 必填标记文本。
   * @default '*'
   */
  requiredMark?: string;
  /**
   * 是否禁用外观。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否为无效状态。
   * @en Whether the field is invalid.
   * @default false
   */
  invalid?: boolean;
  /** 原生 id。 */
  id?: string;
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
import { useComponentSize, useComponentProps } from '@uilo/kit-config';

const rawProps = withDefaults(defineProps<Props>(), {
  text: '',
  htmlFor: '',
  labelSuffix: '',
  required: false,
  requiredMark: '*',
  disabled: false,
  invalid: false,
  id: undefined,
});
const props = useComponentProps('ULabel', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'ULabel');
defineSlots<Slots>();
</script>

<template>
  <label
    :id="id"
    class="u-label"
    :class="[`u-label--${resolvedSize}`, { 'is-disabled': disabled, 'is-invalid': invalid }]"
    :for="htmlFor || undefined"
  >
    <slot>{{ text }}</slot
    >{{ labelSuffix
    }}<span v-if="required" class="u-label__required" aria-hidden="true">{{ requiredMark }}</span>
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

.u-label.is-disabled {
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-label.is-invalid {
  color: var(--uilo-color-state-danger);
}

.u-label__required {
  color: var(--uilo-color-state-danger);
}
</style>
