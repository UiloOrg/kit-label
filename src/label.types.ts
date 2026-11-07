/** 标签尺寸。 */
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
