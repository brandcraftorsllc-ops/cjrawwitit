import ProductCard from './ProductCard.jsx';

/** Product cards, 2 across on phones and 4 on desktop. `featureFirst` makes the first one double width. */
export default function ProductGrid({ products, featureFirst = false }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} wide={featureFirst && index === 0} />
      ))}
    </div>
  );
}
