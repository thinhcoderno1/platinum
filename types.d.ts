interface Product {
  name: string;
  slug: string;
  product_url: string;
  description: string;
  pricing: {
    VND: {
      monthly: string;
      quarterly: string;
      semiannually: string;
      annually: string;
      biennially: string;
      triennially: string;
    };
  };
}
interface Prices {
  success: boolean;
  products: Product[];
  message: string;
}

export { Product, Prices };
