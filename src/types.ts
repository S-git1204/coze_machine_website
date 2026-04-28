export interface Product {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  image: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  features: string[];
  price?: string;
  status: 'in-stock' | 'pre-order' | 'contact';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}
