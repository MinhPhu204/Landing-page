import {defineCliConfig} from 'sanity/cli'

const allowedHosts = (process.env.SANITY_STUDIO_ALLOWED_HOSTS as string)?.split(',')

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID as string,
    dataset: process.env.SANITY_STUDIO_DATASET as string,
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
  vite: {
    server: {
      allowedHosts
    },
    preview: {
      allowedHosts
    }
  }
})
