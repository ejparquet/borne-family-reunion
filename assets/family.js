// ============================================================
// BORNE FAMILY TREES. Edit this file to add or update family members.
//
// The site works out generations, children, grandchildren and siblings
// from the links below, so you only say who each person's parents are.
//
// TO ADD SOMEONE
//   1. Give them a short unique id (no spaces), such as 'f-mary-1931'.
//      Ids must be unique across ALL three branches.
//   2. Born into the family? List their parents' ids:
//        parents: ['f-john', 'f-ruth']     (one parent is fine)
//   3. Married? Add spouse on EITHER person, not both:
//        spouse: 'f-ruth'                  (more than once: ['f-ruth','f-ellen'])
//   4. Someone who married in goes in the same list with no parents.
//
// PERSON FIELDS
//   id, name        required
//   born, died      a year or date, such as "1931" or "Mar 4, 1852". Leave died out if living.
//   place           where they lived or were born
//   photo           image path, such as "images/people/mary.jpg". A silhouette shows until you add one.
//   parents         ids of their parents
//   spouse          id (or list of ids) of who they married
//   bio             short biography shown when their card is opened. Use \n\n between paragraphs.
// ============================================================

const HE = 'Write a short biography here: where he was born, the work he did, the family he raised, and what people still say about him at the table.\n\nAdd a favorite memory or saying, and note who passed the story down.';
const SHE = 'Write a short biography here: where she was born, how she kept the family together, her church and community, and the recipes or sayings she left behind.\n\nAdd a favorite memory, and note who passed the story down.';

window.FAMILY_TREES = {
  first: {
    name: 'First branch', letter: '1', color: '#a9b77a', ink: '#0c0a10',
    blurb: 'Add a line about where this line first put down roots in Louisiana.',
    people: [
      { id: 'f-patriarch', name: '[Patriarch] Borne', born: 'c. 18__', died: '18__', place: '[Place]', spouse: 'f-matriarch', bio: HE },
      { id: 'f-matriarch', name: '[Matriarch] Borne', born: 'c. 18__', died: '19__', place: '[Place]', bio: SHE },
      { id: 'f-eldest', name: '[Eldest son] Borne', born: '18__', died: '19__', parents: ['f-patriarch', 'f-matriarch'], spouse: 'f-eldest-wife' },
      { id: 'f-eldest-wife', name: '[Spouse] Borne', born: '18__', died: '19__' },
      { id: 'f-daughter', name: '[Daughter] Borne', born: '18__', died: '19__', parents: ['f-patriarch', 'f-matriarch'], spouse: 'f-daughter-husband' },
      { id: 'f-daughter-husband', name: '[Spouse]', born: '18__', died: '19__' },
      { id: 'f-youngest', name: '[Youngest son] Borne', born: '18__', died: '19__', parents: ['f-patriarch', 'f-matriarch'] },
      { id: 'f-grandson', name: '[Grandson] Borne', born: '19__', died: '20__', parents: ['f-eldest', 'f-eldest-wife'], spouse: 'f-grandson-wife' },
      { id: 'f-grandson-wife', name: '[Spouse] Borne', born: '19__' },
      { id: 'f-granddaughter', name: '[Granddaughter] Borne', born: '19__', parents: ['f-eldest', 'f-eldest-wife'] },
      { id: 'f-daughters-child', name: '[Grandchild]', born: '19__', parents: ['f-daughter', 'f-daughter-husband'] },
      { id: 'f-great-1', name: '[Great-grandchild] Borne', born: '19__', parents: ['f-grandson', 'f-grandson-wife'] },
      { id: 'f-great-2', name: '[Great-grandchild] Borne', born: '19__', parents: ['f-grandson', 'f-grandson-wife'] },
      { id: 'f-baby', name: '[Newest baby] Borne', born: '20__', parents: ['f-great-1'] }
    ]
  },
  second: {
    name: 'Second branch', letter: '2', color: '#e8954f', ink: '#0c0a10',
    blurb: 'Add a line about the land, the work and the faith of this line.',
    people: [
      { id: 's-patriarch', name: '[Patriarch] Borne', born: 'c. 18__', died: '19__', place: '[Place]', spouse: 's-matriarch', bio: HE },
      { id: 's-matriarch', name: '[Matriarch] Borne', born: 'c. 18__', died: '19__', place: '[Place]', bio: SHE },
      { id: 's-eldest', name: '[Eldest daughter] Borne', born: '19__', died: '20__', parents: ['s-patriarch', 's-matriarch'], spouse: 's-eldest-husband' },
      { id: 's-eldest-husband', name: '[Spouse]', born: '19__', died: '20__' },
      { id: 's-second', name: '[Second son] Borne', born: '19__', died: '20__', parents: ['s-patriarch', 's-matriarch'], spouse: 's-second-wife' },
      { id: 's-second-wife', name: '[Spouse] Borne', born: '19__' },
      { id: 's-child-1', name: '[Grandchild]', born: '19__', parents: ['s-eldest', 's-eldest-husband'], spouse: 's-child-1-spouse' },
      { id: 's-child-1-spouse', name: '[Spouse]', born: '19__' },
      { id: 's-child-2', name: '[Grandchild]', born: '19__', parents: ['s-eldest', 's-eldest-husband'] },
      { id: 's-child-3', name: '[Grandchild] Borne', born: '19__', parents: ['s-second', 's-second-wife'] },
      { id: 's-great-1', name: '[Great-grandchild]', born: '20__', parents: ['s-child-1', 's-child-1-spouse'] },
      { id: 's-great-2', name: '[Great-grandchild]', born: '20__', parents: ['s-child-1', 's-child-1-spouse'] }
    ]
  },
  third: {
    name: 'Third branch', letter: '3', color: '#946f2c', ink: '#fffdf8',
    blurb: 'Add a line about how the families met and the homeplace everyone remembers.',
    people: [
      { id: 't-patriarch', name: '[Patriarch] Borne', born: 'c. 18__', died: '19__', place: '[Place]', spouse: 't-matriarch', bio: HE },
      { id: 't-matriarch', name: '[Matriarch] Borne', born: 'c. 18__', died: '19__', place: '[Place]', bio: SHE },
      { id: 't-eldest', name: '[Eldest son] Borne', born: '19__', died: '20__', parents: ['t-patriarch', 't-matriarch'], spouse: 't-eldest-wife' },
      { id: 't-eldest-wife', name: '[Spouse] Borne', born: '19__', died: '20__' },
      { id: 't-youngest', name: '[Youngest daughter] Borne', born: '19__', parents: ['t-patriarch', 't-matriarch'] },
      { id: 't-child-1', name: '[Grandchild] Borne', born: '19__', parents: ['t-eldest', 't-eldest-wife'], spouse: 't-child-1-spouse' },
      { id: 't-child-1-spouse', name: '[Spouse] Borne', born: '19__' },
      { id: 't-child-2', name: '[Grandchild] Borne', born: '19__', parents: ['t-eldest', 't-eldest-wife'] },
      { id: 't-great-1', name: '[Great-grandchild] Borne', born: '20__', parents: ['t-child-1', 't-child-1-spouse'] },
      { id: 't-great-2', name: '[Great-grandchild] Borne', born: '20__', parents: ['t-child-1', 't-child-1-spouse'] }
    ]
  }
};
