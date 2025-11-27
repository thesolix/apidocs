import { defineConfig } from 'vitepress'

export default defineConfig ({
    title: '12Group REST API',
    description: '12Group API Documentation',
    cleanUrls: true,
    themeConfig: {
        nav:[
            {text: 'Guide', link: '/guide/introduction'},
            {text: 'API', link: '/api/'},
        ],
        sidebar:{
            '/guide/': [
                {text: 'Getting Started', link: '/guide/introduction'},
                {text: 'Auth', link: '/guide/auth'}
            ],
            '/api': [
                {text: 'Overview', link: '/api/'}
            ],
        },
        search: {provider: 'local'}
    }
})