export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: 'Coffee' | 'Brunch' | 'Desserts' | 'Drinks';
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Pistachio Rose Latte',
    price: '₹380',
    description: 'House-made pistachio butter, subtle rose infusion, and double-shot Arabica.',
    category: 'Coffee',
  },
  {
    id: '2',
    name: 'Wild Mushroom Truffle Pasta',
    price: '₹680',
    description: 'Hand-cut tagliatelle, porcini cream, shaved black truffle, and aged parmesan.',
    category: 'Brunch',
  },
  {
    id: '3',
    name: 'Avocado & Burrata Tartine',
    price: '₹590',
    description: 'Creamy burrata, smashed hass avocado, and balsamic glaze on artisanal sourdough.',
    category: 'Brunch',
  },
  {
    id: '4',
    name: 'Signature "Beige" Tiramisu',
    price: '₹450',
    description: 'Traditional mascarpone cream, espresso-soaked savoiardi, and premium cocoa.',
    category: 'Desserts',
  },
  {
    id: '5',
    name: 'Cold Brew Citrus Tonic',
    price: '₹320',
    description: '18-hour cold brew, botanical tonic, and charred orange peel.',
    category: 'Drinks',
  },
  {
    id: '6',
    name: 'Turkish Eggs (Cilbir)',
    price: '₹540',
    description: 'Garlic-infused Greek yogurt, chili Aleppo butter, and fresh dill with warm pita.',
    category: 'Brunch',
  },
];
