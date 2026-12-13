import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'specter',
  title: 'Specter',
  license: 'mit',
  packageRepo: 'https://github.com/Start9-Community/specter-startos',
  upstreamRepo: 'https://github.com/cryptoadvance/specter-desktop',
  marketingUrl: 'https://specter.solutions',
  donationUrl: null,
  description: { short, long },
  volumes: ['main'],
  images: {
    specter: {
      source: {
        dockerBuild: {
          buildArgs: {
            IMAGE:
              'ghcr.io/cryptoadvance/specter-desktop:v2.5.0@sha256:38510ee8e0f6a08a584981280a84b03993aa206e2b8cdd6183f2cedb15f66bfa',
          },
        },
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
  },
})
