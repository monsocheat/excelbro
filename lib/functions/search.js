// Shared function-search data and utilities.
// Keep function page metadata here so the homepage search and dedicated search page
// always use the same searchable index.

export const functionCategories = [
  { href: '/functions/financial', tag: 'ហិរញ្ញវត្ថុ', title: 'Financial Functions', description: 'រូបមន្តហិរញ្ញវត្ថុសំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ ដើម្បីជួយសម្រួលដល់ការគណនាការប្រាក់ ការវិនិយោគ និងការបង់ប្រាក់ផ្សេងៗ' },
  { href: '/functions/logical', tag: 'តក្កវិជ្ជា', title: 'Logical Functions', description: 'ស្វែងយល់ពីមុខងាររូបមន្តតក្កវិជ្ជាសំខាន់ៗទាំងអស់នៅក្នុង Excel ជាភាសាខ្មែរ' },
  { href: '/functions/text', tag: 'អត្ថបទ', title: 'Text Functions', description: 'រៀនមុខងារអត្ថបទនៅក្នុង Excel ដើម្បីគ្រប់គ្រង និងកែច្នៃទិន្នន័យជាអក្សរ' },
  { href: '/functions/look-up-and-reference-function', tag: 'ស្វែងរក និងយោង', title: 'Lookup & Reference Functions', description: 'រៀនមុខងារស្វែងរក និងយោងសំខាន់ៗនៅក្នុង Excel ជាភាសាខ្មែរ' },
];

export const individualFunctions = [
  { title: 'មុខងារ VLOOKUP', tag: 'ស្វែងរក និងយោង', description: 'ស្វែងរកទិន្នន័យក្នុងតារាងតាមជួរឈរ។', searchTerms: 'VLOOKUP V LOOKUP vertical lookup ស្វែងរកតាមជួរឈរ', href: '/functions/look-up-and-reference-function/vlookup-function' },
  { title: 'មុខងារ HLOOKUP', tag: 'ស្វែងរក និងយោង', description: 'ស្វែងរកទិន្នន័យក្នុងតារាងតាមជួរដេក។', searchTerms: 'HLOOKUP H LOOKUP horizontal lookup ស្វែងរកតាមជួរដេក', href: '/functions/look-up-and-reference-function/hlookup-function' },
  { title: 'មុខងារ XLOOKUP', tag: 'ស្វែងរក និងយោង', description: 'ស្វែងរកតម្លៃក្នុងជួរទិន្នន័យ និងបង្ហាញលទ្ធផលដែលត្រូវគ្នា។', searchTerms: 'XLOOKUP X LOOKUP lookup modern lookup', href: '/functions/look-up-and-reference-function/xlookup-function' },
  { title: 'មុខងារ LOOKUP', tag: 'ស្វែងរក និងយោង', description: 'ស្វែងរកតម្លៃក្នុងជួរដេក ឬជួរឈរតែមួយ។', searchTerms: 'LOOKUP lookup', href: '/functions/look-up-and-reference-function/lookup-function' },
  { title: 'មុខងារ ADDRESS', tag: 'ស្វែងរក និងយោង', description: 'បង្កើតអាសយដ្ឋានក្រឡា ដោយប្រើលេខជួរដេក និងជួរឈរ។', searchTerms: 'ADDRESS cell reference cell address', href: '/functions/look-up-and-reference-function/address-function' },
];

export function getFunctionSearchItems(featuredFunctions = []) {
  return [
    ...functionCategories,
    ...individualFunctions,
    ...featuredFunctions.map((item) => ({
      ...item,
      searchTerms: `${item.title.replace('មុខងារ ', '')} ${item.searchTerms || ''}`,
    })),
  ];
}


// Build autocomplete suggestions from the same searchable function index.
// Suggestions are not maintained as a separate hardcoded keyword list.
export function getFunctionKeywordSuggestions(query, items = getFunctionSearchItems(), limit = 8) {
  const words = query.trim().toLocaleLowerCase().split(/\\s+/);
  const currentWord = words[words.length - 1] || '';
  if (!currentWord) return [];

  const candidates = new Map();

  items.forEach((item) => {
    const source = [
      item.title,
      item.searchTerms,
      item.tag,
      item.description,
    ].filter(Boolean).join(' ');

    source
      .split(/[^\\p{L}\\p{N}_&.-]+/u)
      .map((word) => word.trim())
      .filter((word) => word.length > 1)
      .forEach((word) => {
        const normalized = word.toLocaleLowerCase();
        if (!normalized.startsWith(currentWord)) return;

        const existing = candidates.get(normalized);
        const isTitleWord = (item.title || '').toLocaleLowerCase().includes(normalized);
        const isAlias = (item.searchTerms || '').toLocaleLowerCase().includes(normalized);
        const score = (isTitleWord ? 3 : 0) + (isAlias ? 2 : 0) + Math.min(word.length, 20) / 100;

        if (!existing || score > existing.score) {
          candidates.set(normalized, { keyword: word, score });
        }
      });
  });

  return [...candidates.values()]
    .sort((a, b) => b.score - a.score || a.keyword.localeCompare(b.keyword))
    .slice(0, limit)
    .map(({ keyword }) => keyword);
}

export function searchFunctions(query, items = getFunctionSearchItems()) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];

  return items
    .map((item) => {
      const title = (item.title || '').toLocaleLowerCase();
      const searchTerms = (item.searchTerms || '').toLocaleLowerCase();
      const tag = (item.tag || '').toLocaleLowerCase();
      const description = (item.description || '').toLocaleLowerCase();
      const searchableText = [title, searchTerms, tag, description].join(' ');
      const score =
        (title.startsWith(normalizedQuery) ? 100 : 0) +
        (title.includes(normalizedQuery) ? 60 : 0) +
        (searchTerms.startsWith(normalizedQuery) ? 50 : 0) +
        (searchTerms.includes(normalizedQuery) ? 30 : 0) +
        (tag.includes(normalizedQuery) ? 10 : 0) +
        (description.includes(normalizedQuery) ? 1 : 0);

      return { item, searchableText, score };
    })
    .filter(({ searchableText }) => searchableText.includes(normalizedQuery))
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
