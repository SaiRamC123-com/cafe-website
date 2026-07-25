export const menu = [
  {
    category: 'Coffee',
    items: [
      { id: 'c1', name: 'Pour Over', price: 180, desc: 'Single-origin, brewed fresh by the cup.', image: 'https://loremflickr.com/400/400/pourover,coffee' },
      { id: 'c2', name: 'Cortado', price: 160, desc: 'Equal parts espresso and steamed milk.', image: 'https://loremflickr.com/400/400/cortado,coffee' },
      { id: 'c3', name: 'Oat Flat White', price: 190, desc: 'Double ristretto, house oat milk.', image: 'https://loremflickr.com/400/400/flatwhite,latte' },
      { id: 'c4', name: 'Cold Brew', price: 170, desc: 'Steeped 18 hours, served over ice.', image: 'https://loremflickr.com/400/400/coldbrew,icedcoffee' },
    ],
  },
  {
    category: 'Tea',
    items: [
      { id: 't1', name: 'Jasmine Green', price: 140, desc: 'Loose leaf, lightly floral.', image: 'https://loremflickr.com/400/400/greentea' },
      { id: 't2', name: 'Masala Chai', price: 130, desc: 'House spice blend, steamed milk.', image: 'https://loremflickr.com/400/400/chai,tea' },
    ],
  },
  {
    category: 'Pastries',
    items: [
      { id: 'p1', name: 'Almond Croissant', price: 150, desc: 'Laminated daily, almond cream filling.', image: 'https://loremflickr.com/400/400/croissant,bakery' },
      { id: 'p2', name: 'Banana Walnut Loaf', price: 120, desc: 'Baked fresh each morning.', image: 'https://loremflickr.com/400/400/bananabread' },
      { id: 'p3', name: 'Sourdough Toast', price: 160, desc: 'Whipped ricotta, honey, chili flake.', image: 'https://loremflickr.com/400/400/sourdoughtoast' },
    ],
  },
  {
    category: 'Light Bites',
    items: [
      { id: 'l1', name: 'Avocado Toast', price: 220, desc: 'Sourdough, chili oil, soft egg.', image: 'https://loremflickr.com/400/400/avocadotoast' },
      { id: 'l2', name: 'Caprese Sandwich', price: 210, desc: 'Fresh mozzarella, basil, tomato.', image: 'https://loremflickr.com/400/400/capresesandwich' },
    ],
  },
]

export const allItems = menu.flatMap((cat) => cat.items)