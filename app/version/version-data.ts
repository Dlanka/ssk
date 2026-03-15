export interface Version {
  version: string;
  buildVersion: string;
  releaseDate: string;
  status: "current" | "previous" | "upcoming";
  releaseNotesLink?: string;
}

/**
 * Version History Data
 *
 * VERSIONING SYSTEM:
 *
 * 1. Version (Semantic Versioning):
 *    - Format: MAJOR.MINOR.PATCH (e.g., "1.0.0")
 *    - MAJOR: Increment for breaking changes or major features
 *    - MINOR: Increment for new features (backward compatible)
 *    - PATCH: Increment for bug fixes and small improvements
 *
 * 2. Build Version (Date-based Build Number):
 *    - Format: YYYY.MM.DD.NNN (e.g., "2026.01.20.001")
 *    - YYYY: Year (4 digits)
 *    - MM: Month (2 digits, zero-padded)
 *    - DD: Day (2 digits, zero-padded)
 *    - NNN: Build sequence number for that day (3 digits, zero-padded)
 *    - Example: "2026.01.20.001" = First build on January 20, 2026
 *
 * 3. Status:
 *    - "current": The latest released version (only one should have this)
 *    - "previous": Past versions (automatically set when new version is added)
 *    - "upcoming": Future/planned releases
 *
 * 4. Release Date:
 *    - Format: YYYY-MM-DD (ISO 8601 format)
 *    - The date when the version was released to production
 *
 * HOW TO UPDATE:
 * 1. When releasing a new version:
 *    - Add new entry at the TOP of the array
 *    - Set status to "current"
 *    - Change previous "current" version status to "previous"
 *    - Update version number following semantic versioning rules
 *    - Set buildVersion to current date + build sequence (e.g., "2026.01.20.001")
 *    - Set releaseDate to the release date
 *    - Add releaseNotesLink pointing to release notes/changelog
 *
 * 2. Build Version Sequence:
 *    - If multiple builds on same day, increment the last number:
 *      - First build: "2026.01.20.001"
 *      - Second build: "2026.01.20.002"
 *      - Third build: "2026.01.20.003"
 */
export const versionHistory: Version[] = [
  {
    version: "1.0.0",
    buildVersion: "2026.01.20.001",
    releaseDate: "2026-01-20",
    status: "current",
    releaseNotesLink:
      "https://dev.azure.com/futuratech-labs/Ziksa-V2/_wiki/wikis/Ziksa-V2.wiki/407/1.0.0-Dev-Release-Note-Build-2026.01.20.001",
  },
];
