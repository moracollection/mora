const I = {
  // Animal Print
  a1: "Animal-01.jpg",
  a2: "Animal-02.jpg",
  a3: "Animal-03.jpg",

  // Bouquets
  b1: "bouquet-01.jpg",
  b2: "bouquet-02.jpg",
  b3: "bouquet-03.jpg",
  b4: "bouquet-04.jpg",
  b5: "bouquet-05.jpg",
  b6: "bouquet-06.jpg",
  b7: "bouquet-07.jpg",
  b8: "bouquet-08.jpg",
  b9: "bouquet-09.jpg",
  b10: "bouquet-10.jpg",
  b11: "bouquet-11.jpg",

  // Flowers
  f1: "flower-01.jpg",
  f2: "flower-02.jpg",
  f3: "flower-03.jpg",
  f4: "flower-04.jpg",
  f5: "flower-05.jpg",
  f6: "flower-06.jpg",
  f7: "flower-07.jpg",
  f8: "flower-08.jpg",
  f9: "flower-09.jpg",
  f10: "flower-10.jpg",
  f11: "flower-11.jpg",
  f12: "flower-12.jpg",
  f13: "flower-13.jpg",

  // Kids
  k1: "card-001.jpg",
  k2: "card-002.jpg",
  k3: "card-003.jpg",
  k4: "card-004.jpg",
  k5: "card-005.jpg",
  k6: "card-006.jpg",

  // Textured
  l1: "textured-01.jpg",
  l2: "textured-02.jpg",
  l3: "textured-03.jpg",
  l4: "textured-04.jpg",
  l5: "textured-05.jpg",

  // Occasions
  m1: "Occasions-01.jpg",
  m2: "Occasions-02.jpg",
  m3: "Occasions-03.jpg",
  m4: "Occasions-04.jpg",

  // Signature
  o1: "card-01.jpg",
  o2: "card-02.jpg",
  o3: "card-03.jpg",
  o4: "card-04.jpg",
  o5: "card-05.jpg",
  o6: "card-06.jpg",
  o7: "card-07.jpg",
  o8: "card-08.jpg",
  o9: "card-09.jpg",
  o10: "card-10.jpg",
  o11: "card-11.jpg",
  o12: "card-12.jpg",
  o13: "card-13.jpg",
  o14: "card-14.jpg",
  o15: "card-15.jpg",
  o16: "card-16.jpg",

  // Ramadan & Eid
  r1: "Ramadan-01.jpg",
  r2: "Ramadan-02.jpg",
  r3: "Ramadan-03.jpg",
  r4: "Ramadan-04.jpg",

  // Vases
  v1: "vase-01.jpg",
  v2: "vase-02.jpg",
  v3: "vase-03.jpg"
};
Object.keys(I).forEach(k => {
  I[k] = "https://raw.githubusercontent.com/moracollection/mora/main/" + I[k];
});
