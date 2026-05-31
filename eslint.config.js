import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

export default defineConfig([
  { name: 'app/files-to-lint', files: ['**/*.{vue,js,mjs,jsx}'] },
  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),
  { languageOptions: { globals: { ...globals.browser } } },

  js.configs.recommended,
  // ✅ 必须用 flat/essential（Vue3），不要写 flat/vue2-essential
  ...pluginVue.configs['flat/essential'],

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),
  skipFormatting,

  // ✅ 强制关闭多根节点校验（双重保险）
  {
    rules: {
      'vue/no-multiple-template-root': 'off',
      'vue/valid-template-root': 'off',
      // 关键：关闭“模板必须多单词”的校验
      'vue/multi-word-component-names': 'off',
    },
  },
])
