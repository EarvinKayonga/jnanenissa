export const adultes = [
  { slug: '', label: 'Présentation', title: 'Expérimentez les savoir-faire marocains' },
  { slug: 'tresors-de-la-ruche', label: 'Trésors de la ruche', title: 'Les trésors de la ruche marocaine' },
  { slug: 'art-du-the', label: "L'art du thé", title: "L'art du thé et des rituels marocains" },
  { slug: 'fleurs-du-maroc', label: 'Fleurs du Maroc', title: 'Fleurs du Maroc : parfums et traditions' },
  { slug: 'secrets-des-plantes', label: 'Secrets des plantes', title: 'Les secrets des plantes et des infusions' },
  { slug: 'olivier', label: "Autour de l'olivier", title: "L'olivier, arbre de vie et de traditions" },
];

export const menuAdultes = adultes.map((a) => ({ href: a.slug ? `/ateliers/${a.slug}` : '/ateliers', label: a.label }));
