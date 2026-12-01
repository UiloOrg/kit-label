import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('label：关联输入、后缀、必填标记与禁用外观', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  const basicLabel = basic.locator('.u-label');
  const basicInput = basic.locator('#demo-name');
  await expect(basicLabel).toHaveText('名称：*');
  await expect(basicLabel).toHaveAttribute('for', 'demo-name');
  await basicLabel.click();
  await expect(basicInput).toBeFocused();
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  const labels = features.locator('.u-label');
  await expect(labels).toHaveCount(8);
  await expect(labels.nth(0)).toHaveText('小号');
  await expect(labels.nth(1)).toHaveText('默认');
  await expect(labels.nth(2)).toHaveText('大号');

  const linkedLabel = features.locator('label[for="label-input"]');
  await linkedLabel.click();
  await expect(features.locator('#label-input')).toBeFocused();

  const customMark = features.locator('.u-label').filter({ hasText: '邮箱：必填' });
  await expect(customMark).toHaveCount(1);
  await expect(customMark.locator('.u-label__required')).toHaveText('必填');

  const disabled = features.locator('.u-label.is-disabled');
  await expect(disabled).toHaveText('只读字段');
  await expect(disabled).not.toHaveAttribute('for');
  await expect(disabled).toHaveCSS('cursor', 'not-allowed');

  const invalid = features.locator('.u-label.is-invalid');
  await expect(invalid).toHaveText('校验失败*');
  await expect(invalid).toHaveCSS('color', /oklch|rgb/);

  const customContent = features.locator('.u-label').filter({ hasText: '自定义标签内容' });
  await expect(customContent.locator('svg')).toHaveCount(1);
  await captureStep(page, testInfo, '02-features');

  expect(errors).toEqual([]);
});
