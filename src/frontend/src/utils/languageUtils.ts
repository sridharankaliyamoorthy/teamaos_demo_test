// utils/languageUtils.ts
export const normalizeLanguageCode = (code: string): string => {
    if (!code) return 'en'; // default fallback

    // Trim and lowercase the code
    const cleanCode = code.trim().toLowerCase();

    // Common non-standard code mappings
    const mappings: Record<string, string> = {
        'cz': 'cs',      // Czech
        'sv': 'se',      // Swedish (some might use this)
        'no': 'nb',      // Norwegian Bokmål
        'br': 'pt-BR',   // Brazilian Portuguese
        'ua': 'uk',      // Ukrainian
        'cn': 'zh-CN',   // Simplified Chinese
        'tw': 'zh-TW',   // Traditional Chinese
    };

    // Handle both simple (cz) and region codes (cz-CZ)
    const [baseCode] = cleanCode.split('-');
    const mappedCode = mappings[baseCode] || cleanCode;

    return mappedCode;
};