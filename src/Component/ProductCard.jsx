import Image from "next/image";

const ProductCard = ({ product }) => {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white">
      {/* Image */}
      <div className="relative w-full h-56">
        {/* <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        /> */}
        {product.inStock ? (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-3 py-1 rounded-full">
            In Stock
          </span>
        ) : (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-3 py-1 rounded-full">
            Out of Stock
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h2 className="text-lg font-semibold text-gray-800">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500">
          {product.description}
        </p>

        {/* Category */}
        <span className="inline-block text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
          {product.category}
        </span>

        {/* Info */}
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>Material:</strong> {product.material}</p>
          <p><strong>Size:</strong> {product.dimensions}</p>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-blue-600">
            {product.currency} {product.price}
          </span>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;