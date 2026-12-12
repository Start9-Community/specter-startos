import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.0:0',
  releaseNotes: {
    en_US:
      'Update Specter Desktop to v2.5.0. Upgrades Flask, Werkzeug, Spectrum, cryptography and other dependencies, improves compatibility, and adds network consistency checks. Built with Start SDK 5.0.1; requires StartOS 0.4.3 or later. Create a full backup before upgrading. [Full release notes](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.5.0).',
    es_ES:
      'Actualización de Specter Desktop a v2.5.0. Actualiza Flask, Werkzeug, Spectrum, cryptography y otras dependencias, mejora la compatibilidad e incorpora comprobaciones de coherencia de red. Compilado con Start SDK 5.0.1; requiere StartOS 0.4.3 o posterior. Crea una copia de seguridad completa antes de actualizar. [Notas de la versión completas](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.5.0).',
    de_DE:
      'Update von Specter Desktop auf v2.5.0. Aktualisiert Flask, Werkzeug, Spectrum, cryptography und weitere Abhängigkeiten, verbessert die Kompatibilität und ergänzt Netzwerk-Konsistenzprüfungen. Mit Start SDK 5.0.1 erstellt; benötigt StartOS 0.4.3 oder neuer. Erstelle vor dem Update ein vollständiges Backup. [Vollständige Versionshinweise](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.5.0).',
    pl_PL:
      'Aktualizacja Specter Desktop do v2.5.0. Aktualizuje Flask, Werkzeug, Spectrum, cryptography i inne zależności, poprawia kompatybilność oraz dodaje kontrole spójności sieci. Zbudowano przy użyciu Start SDK 5.0.1; wymaga StartOS 0.4.3 lub nowszego. Przed aktualizacją wykonaj pełną kopię zapasową. [Pełne informacje o wydaniu](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.5.0).',
    fr_FR:
      'Mise à jour de Specter Desktop vers la version 2.5.0. Met à jour Flask, Werkzeug, Spectrum, cryptography et d’autres dépendances, améliore la compatibilité et ajoute des vérifications de cohérence du réseau. Construit avec Start SDK 5.0.1 ; nécessite StartOS 0.4.3 ou une version ultérieure. Effectuez une sauvegarde complète avant la mise à jour. [Notes de version complètes](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.5.0).',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
