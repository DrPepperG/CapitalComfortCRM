// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    modules: [
        '@nuxt/eslint',
        '@nuxt/ui',
        '@vueuse/nuxt',
        '@nuxt/hints',
        '@nuxt/image',
        '@nuxt/scripts',
        '@nuxtjs/i18n',
        '@nuxtjs/seo',
        '@nuxthub/core'
    ],

    devtools: {
        enabled: true
    },

    css: ['~/assets/css/main.css'],

    ui: {
        eslint: {
            rules: {
                'no-unknown-classes': 'error',
                'no-conflicting-classes': 'error',
                'no-palette-colors': 'error'
            }
        }
    },

    buildDir: '.nuxt',

    routeRules: {
        '/api/**': {
            cors: true
        }
    },

    compatibilityDate: '2026-06-30',

    hub: {
        db: 'postgresql'
    },

    eslint: {
        config: {
            stylistic: {
                commaDangle: 'never',
                braceStyle: '1tbs',
                indent: 4
            }
        }
    }
})
