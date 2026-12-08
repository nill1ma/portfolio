import { translations } from '../src/i18n/translations';

type TranslationKeys = typeof translations;
type Language = keyof TranslationKeys;

const languages: Language[] = ['pt', 'en', 'es'];

function getKeyPaths(obj: any, prefix = ''): string[] {
  const paths: string[] = [];
  for (const key in obj) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      paths.push(...getKeyPaths(obj[key], path));
    } else {
      paths.push(path);
    }
  }
  return paths;
}

function getAllKeys(lang: Language): string[] {
  return getKeyPaths(translations[lang]);
}

function checkConsistency() {
  const ptKeys = getAllKeys('pt');
  const enKeys = getAllKeys('en');
  const esKeys = getAllKeys('es');

  const missing: { lang: Language; keys: string[] }[] = [];
  const extra: { lang: Language; keys: string[] }[] = [];

  // Check for missing keys in EN and ES
  for (const key of ptKeys) {
    if (!enKeys.includes(key)) missing.push({ lang: 'en', keys: [key] });
    if (!esKeys.includes(key)) missing.push({ lang: 'es', keys: [key] });
  }

  // Check for extra keys in EN and ES
  for (const key of enKeys) {
    if (!ptKeys.includes(key)) extra.push({ lang: 'en', keys: [key] });
  }
  for (const key of esKeys) {
    if (!ptKeys.includes(key)) extra.push({ lang: 'es', keys: [key] });
  }

  if (missing.length > 0) {
    console.error('❌ Missing translation keys:');
    missing.forEach(({ lang, keys }) => console.error(`   ${lang}: ${keys.join(', ')}`));
  }

  if (extra.length > 0) {
    console.error('❌ Extra translation keys (not in PT):');
    extra.forEach(({ lang, keys }) => console.error(`   ${lang}: ${keys.join(', ')}`));
  }

  if (missing.length > 0 || extra.length > 0) {
    process.exit(1);
  }

  console.log('✅ i18n validation passed');
}

checkConsistency();
