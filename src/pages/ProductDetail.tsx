import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingBag, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storefrontApiRequest, ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { CartDrawer } from "@/components/store/CartDrawer";

const GET_PRODUCT_BY_HANDLE = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      description
      handle
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 5) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            availableForSale
            selectedOptions {
              name
              value
            }
          }
        }
      }
      options {
        name
        values
      }
    }
  }
`;

const ProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    const loadProduct = async () => {
      if (!handle) return;
      
      try {
        const data = await storefrontApiRequest(GET_PRODUCT_BY_HANDLE, { handle });
        if (data?.data?.productByHandle) {
          const productData: ShopifyProduct = { node: data.data.productByHandle };
          setProduct(productData);
          // Set default variant
          if (productData.node.variants.edges.length > 0) {
            setSelectedVariant(productData.node.variants.edges[0].node.id);
          }
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [handle]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    const variant = product.node.variants.edges.find(v => v.node.id === selectedVariant)?.node;
    if (!variant) return;

    addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity,
      selectedOptions: variant.selectedOptions || [],
    });

    toast.success("Added to cart", {
      description: `${product.node.title} (${variant.title}) x${quantity}`,
      position: "top-center",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-pulse text-zinc-500">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h2 className="text-xl font-medium mb-4">Product not found</h2>
        <Link to="/store">
          <Button variant="outline">Back to Store</Button>
        </Link>
      </div>
    );
  }

  const images = product.node.images.edges;
  const variants = product.node.variants.edges;
  const currentVariant = variants.find(v => v.node.id === selectedVariant)?.node;
  const price = currentVariant?.price || product.node.priceRange.minVariantPrice;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/store" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Store</span>
          </Link>
          
          <h1 className="font-serif text-xl tracking-tight">Vibe Store</h1>
          
          <CartDrawer />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Images */}
            <div className="space-y-4">
              <div className="aspect-square bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800">
                {images.length > 0 ? (
                  <img
                    src={images[selectedImage].node.url}
                    alt={images[selectedImage].node.altText || product.node.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingBag className="w-24 h-24 text-zinc-600" />
                  </div>
                )}
              </div>
              
              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-md overflow-hidden border-2 flex-shrink-0 ${
                        selectedImage === index ? 'border-white' : 'border-zinc-700'
                      }`}
                    >
                      <img
                        src={img.node.url}
                        alt={img.node.altText || `${product.node.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl mb-2">{product.node.title}</h1>
                <p className="text-2xl font-semibold">
                  {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
                </p>
              </div>

              <p className="text-zinc-400 leading-relaxed">
                {product.node.description}
              </p>

              {/* Size/Variant Selection */}
              {product.node.options.map((option) => (
                <div key={option.name}>
                  <label className="block text-sm font-medium mb-2">{option.name}</label>
                  <div className="flex flex-wrap gap-2">
                    {variants
                      .filter(v => v.node.availableForSale)
                      .map((variant) => {
                        const optionValue = variant.node.selectedOptions.find(
                          o => o.name === option.name
                        )?.value;
                        
                        return (
                          <button
                            key={variant.node.id}
                            onClick={() => setSelectedVariant(variant.node.id)}
                            className={`px-4 py-2 rounded-md border ${
                              selectedVariant === variant.node.id
                                ? 'border-white bg-white text-black'
                                : 'border-zinc-700 hover:border-zinc-500'
                            }`}
                          >
                            {optionValue || variant.node.title}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-md border border-zinc-700 flex items-center justify-center hover:border-zinc-500"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-medium w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-md border border-zinc-700 flex items-center justify-center hover:border-zinc-500"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button 
                size="lg" 
                onClick={handleAddToCart}
                className="w-full bg-white text-black hover:bg-zinc-200 text-lg py-6"
                disabled={!selectedVariant}
              >
                Add to Cart — {price.currencyCode} {(parseFloat(price.amount) * quantity).toFixed(2)}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
