import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Alert, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  images: string[];
  rating: number;
  reviews: number;
  stock: number;
  category: string;
  description: string;
  manufacturer: string;
  specifications: string[];
  features: string[];
  inStock: boolean;
  discount: number;
  warranty: string;
  shipping: string;
}

const { width, height } = Dimensions.get('window');

export default function ProductDetail() {
  const router = useRouter();
  const { productId } = useLocalSearchParams();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isInCart, setIsInCart] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  // Datos del producto (en una app real vendría de una API)
  const product: Product = {
    id: parseInt(productId as string) || 1,
    name: "iPhone 15 Pro Max",
    price: 45000,
    originalPrice: 50000,
    images: [
      "📱", "📷", "🔋", "💎", "🎨"
    ],
    rating: 4.8,
    reviews: 1247,
    stock: 15,
    category: "Smartphones",
    description: "El iPhone 15 Pro Max redefine la experiencia móvil con su potente chip A17 Pro, sistema de cámara profesional y diseño de titanio ultraligero. Perfecto para profesionales creativos y usuarios que buscan lo mejor en tecnología móvil.",
    manufacturer: "Apple Inc.",
    specifications: [
      "Pantalla: 6.7 pulgadas Super Retina XDR",
      "Procesador: A17 Pro chip",
      "Almacenamiento: 256GB, 512GB, 1TB",
      "Cámara: Sistema triple 48MP + 12MP + 12MP",
      "Batería: Hasta 29 horas de video",
      "Conectividad: 5G, Wi-Fi 6E, Bluetooth 5.3",
      "Material: Titanio grado 5",
      "Resistencia: IP68"
    ],
    features: [
      "Fotografía profesional con IA",
      "Grabación de video ProRes",
      "Action Button personalizable",
      "USB-C con Thunderbolt 3",
      "Face ID avanzado",
      "Modo Retrato mejorado",
      "Estabilización óptica de imagen",
      "Dolby Vision HDR"
    ],
    inStock: true,
    discount: 10,
    warranty: "2 años de garantía internacional",
    shipping: "Envío gratis a toda Honduras"
  };

  // Productos relacionados (en una app real vendría de una API)
  const allRelatedProducts: Product[] = [
    {
      id: 2,
      name: "iPhone 15 Pro",
      price: 40000,
      originalPrice: 45000,
      images: ["📱", "📷"],
      rating: 4.7,
      reviews: 892,
      stock: 8,
      category: "Smartphones",
      description: "El iPhone 15 Pro con chip A17 Pro y cámara profesional",
      manufacturer: "Apple Inc.",
      specifications: ["Pantalla: 6.1 pulgadas", "Procesador: A17 Pro"],
      features: ["Fotografía profesional", "USB-C"],
      inStock: true,
      discount: 11,
      warranty: "2 años de garantía",
      shipping: "Envío gratis"
    },
    {
      id: 3,
      name: "Samsung Galaxy S24 Ultra",
      price: 42000,
      originalPrice: 48000,
      images: ["📱", "🔋"],
      rating: 4.6,
      reviews: 1156,
      stock: 12,
      category: "Smartphones",
      description: "El smartphone Android más avanzado con S Pen",
      manufacturer: "Samsung",
      specifications: ["Pantalla: 6.8 pulgadas", "Procesador: Snapdragon 8 Gen 3"],
      features: ["S Pen incluido", "Cámara 200MP"],
      inStock: true,
      discount: 12,
      warranty: "2 años de garantía",
      shipping: "Envío gratis"
    },
    {
      id: 4,
      name: "AirPods Pro 2",
      price: 8500,
      originalPrice: 9500,
      images: ["🎧", "🔋"],
      rating: 4.9,
      reviews: 2341,
      stock: 25,
      category: "Audio",
      description: "Auriculares inalámbricos con cancelación de ruido",
      manufacturer: "Apple Inc.",
      specifications: ["Cancelación de ruido", "Audio espacial"],
      features: ["Cancelación de ruido", "Audio espacial"],
      inStock: true,
      discount: 10,
      warranty: "1 año de garantía",
      shipping: "Envío gratis"
    },
    {
      id: 5,
      name: "MacBook Air M3",
      price: 65000,
      originalPrice: 70000,
      images: ["💻", "🔋"],
      rating: 4.8,
      reviews: 567,
      stock: 6,
      category: "Laptops",
      description: "Laptop ultradelgada con chip M3",
      manufacturer: "Apple Inc.",
      specifications: ["Chip M3", "Pantalla 13.6 pulgadas"],
      features: ["Diseño ultradelgado", "Batería de larga duración"],
      inStock: true,
      discount: 7,
      warranty: "2 años de garantía",
      shipping: "Envío gratis"
    },
    {
      id: 6,
      name: "iPad Pro 12.9",
      price: 35000,
      originalPrice: 40000,
      images: ["📱", "✏️"],
      rating: 4.7,
      reviews: 423,
      stock: 9,
      category: "Tablets",
      description: "Tablet profesional con Apple Pencil",
      manufacturer: "Apple Inc.",
      specifications: ["Pantalla 12.9 pulgadas", "Chip M2"],
      features: ["Apple Pencil compatible", "Pantalla Liquid Retina XDR"],
      inStock: true,
      discount: 12,
      warranty: "2 años de garantía",
      shipping: "Envío gratis"
    }
  ];

  // Cargar productos relacionados al montar el componente
  useEffect(() => {
    // Filtrar productos relacionados (excluir el producto actual)
    const filtered = allRelatedProducts.filter(p => p.id !== product.id);
    // Tomar los primeros 4 productos relacionados
    setRelatedProducts(filtered.slice(0, 4));
  }, [product.id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-HN', {
      style: 'currency',
      currency: 'HNL',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const addToCart = () => {
    setIsInCart(true);
    Alert.alert(
      "¡Agregado al carrito!",
      `${product.name} (${quantity} unidad${quantity > 1 ? 'es' : ''}) ha sido agregado a tu carrito.`,
      [
        { text: 'Seguir comprando', style: 'cancel' },
        { text: 'Ver carrito', onPress: () => router.push('/cart') }
      ]
    );
  };

  const buyNow = () => {
    Alert.alert(
      "Compra directa",
      `¿Deseas comprar ${product.name} por ${formatPrice(product.price * quantity)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Confirmar compra', onPress: () => router.push('/checkout') }
      ]
    );
  };

  const handleRelatedProductPress = (relatedProduct: Product) => {
    router.push(`/product-detail?productId=${relatedProduct.id}`);
  };

  const addRelatedToCart = (relatedProduct: Product) => {
    Alert.alert(
      "¡Agregado al carrito!",
      `${relatedProduct.name} ha sido agregado a tu carrito.`,
      [
        { text: 'Seguir viendo', style: 'cancel' },
        { text: 'Ver carrito', onPress: () => router.push('/cart') }
      ]
    );
  };

  const renderStars = (rating: number) => {
    return (
      <View style={styles.starsContainer}>
        {[...Array(5)].map((_, i) => (
          <Ionicons
            key={i}
            name={i < Math.floor(rating) ? "star" : "star-outline"}
            size={16}
            color="#ffc107"
          />
        ))}
        <Text style={styles.ratingText}>{rating}</Text>
        <Text style={styles.reviewsText}>({product.reviews} reseñas)</Text>
      </View>
    );
  };

  const renderImageGallery = () => (
    <View style={styles.imageGalleryContainer}>
      {/* Imagen principal */}
      <View style={styles.mainImageContainer}>
        <Text style={styles.mainImageEmoji}>{product.images[selectedImageIndex]}</Text>
        {product.discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{product.discount}%</Text>
          </View>
        )}
        {!product.inStock && (
          <View style={styles.outOfStockOverlay}>
            <Text style={styles.outOfStockText}>Agotado</Text>
          </View>
        )}
      </View>

      {/* Galería de miniaturas */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.thumbnailContainer}
        contentContainerStyle={styles.thumbnailContent}
      >
        {product.images.map((image, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.thumbnail,
              selectedImageIndex === index && styles.thumbnailSelected
            ]}
            onPress={() => setSelectedImageIndex(index)}
            activeOpacity={0.7}
          >
            <Text style={styles.thumbnailEmoji}>{image}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderQuantitySelector = () => (
    <View style={styles.quantityContainer}>
      <Text style={styles.quantityLabel}>Cantidad:</Text>
      <View style={styles.quantitySelector}>
        <TouchableOpacity
          style={[styles.quantityButton, quantity <= 1 && styles.quantityButtonDisabled]}
          onPress={() => setQuantity(Math.max(1, quantity - 1))}
          disabled={quantity <= 1}
        >
          <Ionicons name="remove" size={20} color={quantity <= 1 ? "#6b7280" : "#00ff88"} />
        </TouchableOpacity>
        <Text style={styles.quantityText}>{quantity}</Text>
        <TouchableOpacity
          style={[styles.quantityButton, quantity >= product.stock && styles.quantityButtonDisabled]}
          onPress={() => setQuantity(Math.min(product.stock, quantity + 1))}
          disabled={quantity >= product.stock}
        >
          <Ionicons name="add" size={20} color={quantity >= product.stock ? "#6b7280" : "#00ff88"} />
        </TouchableOpacity>
      </View>
      <Text style={styles.stockText}>{product.stock} disponibles</Text>
    </View>
  );

  const renderSpecifications = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Especificaciones Técnicas</Text>
      {product.specifications.map((spec, index) => (
        <View key={index} style={styles.specItem}>
          <Ionicons name="checkmark-circle" size={16} color="#00ff88" />
          <Text style={styles.specText}>{spec}</Text>
        </View>
      ))}
    </View>
  );

  const renderFeatures = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Características Destacadas</Text>
      {product.features.map((feature, index) => (
        <View key={index} style={styles.featureItem}>
          <Ionicons name="star" size={16} color="#ffc107" />
          <Text style={styles.featureText}>{feature}</Text>
        </View>
      ))}
    </View>
  );

  const renderRelatedProducts = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Productos Relacionados</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.relatedProductsContainer}
        contentContainerStyle={styles.relatedProductsContent}
      >
        {relatedProducts.map((relatedProduct) => (
          <TouchableOpacity
            key={relatedProduct.id}
            style={styles.relatedProductCard}
            onPress={() => handleRelatedProductPress(relatedProduct)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
              style={styles.relatedProductGradient}
            >
              {/* Imagen del producto */}
              <View style={styles.relatedProductImageContainer}>
                <Text style={styles.relatedProductEmoji}>{relatedProduct.images[0]}</Text>
                {relatedProduct.discount > 0 && (
                  <View style={styles.relatedDiscountBadge}>
                    <Text style={styles.relatedDiscountText}>-{relatedProduct.discount}%</Text>
                  </View>
                )}
                {!relatedProduct.inStock && (
                  <View style={styles.relatedOutOfStockOverlay}>
                    <Text style={styles.relatedOutOfStockText}>Agotado</Text>
                  </View>
                )}
              </View>

              {/* Información del producto */}
              <View style={styles.relatedProductInfo}>
                <Text style={styles.relatedProductCategory}>{relatedProduct.category}</Text>
                <Text style={styles.relatedProductName} numberOfLines={2}>{relatedProduct.name}</Text>
                
                {/* Rating */}
                <View style={styles.relatedRatingContainer}>
                  <View style={styles.relatedStars}>
                    {[...Array(5)].map((_, i) => (
                      <Ionicons
                        key={i}
                        name={i < Math.floor(relatedProduct.rating) ? "star" : "star-outline"}
                        size={10}
                        color="#ffc107"
                      />
                    ))}
                  </View>
                  <Text style={styles.relatedRatingText}>{relatedProduct.rating}</Text>
                </View>

                {/* Precios */}
                <View style={styles.relatedPriceContainer}>
                  <Text style={styles.relatedCurrentPrice}>{formatPrice(relatedProduct.price)}</Text>
                  {relatedProduct.originalPrice > relatedProduct.price && (
                    <Text style={styles.relatedOriginalPrice}>{formatPrice(relatedProduct.originalPrice)}</Text>
                  )}
                </View>

                {/* Botón de agregar al carrito */}
                <TouchableOpacity
                  style={[
                    styles.relatedAddToCartButton,
                    !relatedProduct.inStock && styles.relatedAddToCartButtonDisabled
                  ]}
                  onPress={(e) => {
                    e.stopPropagation();
                    if (relatedProduct.inStock) {
                      addRelatedToCart(relatedProduct);
                    }
                  }}
                  disabled={!relatedProduct.inStock}
                >
                  <Ionicons 
                    name="add" 
                    size={16} 
                    color={relatedProduct.inStock ? "#00ff88" : "#6b7280"} 
                  />
                  <Text style={[
                    styles.relatedAddToCartText,
                    !relatedProduct.inStock && styles.relatedAddToCartTextDisabled
                  ]}>
                    {relatedProduct.inStock ? "Agregar" : "Agotado"}
                  </Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <LinearGradient
      colors={['#0f2e1a', '#1e4b2e', '#2d5a3d']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.backgroundGlassmorphism}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <View style={styles.backButtonGlassmorphism}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </View>
          </TouchableOpacity>
          
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <View style={styles.headerButtonGlassmorphism}>
                <Ionicons name="heart-outline" size={20} color="#00ff88" />
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <View style={styles.headerButtonGlassmorphism}>
                <Ionicons name="share-outline" size={20} color="#00ff88" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Galería de imágenes */}
          {renderImageGallery()}

          {/* Información del producto */}
          <View style={styles.productInfo}>
            <View style={styles.categoryContainer}>
              <Text style={styles.category}>{product.category}</Text>
              <Text style={styles.manufacturer}>por {product.manufacturer}</Text>
            </View>

            <Text style={styles.productName}>{product.name}</Text>

            {/* Rating */}
            {renderStars(product.rating)}

            {/* Precios */}
            <View style={styles.priceContainer}>
              <Text style={styles.currentPrice}>{formatPrice(product.price)}</Text>
              {product.originalPrice > product.price && (
                <Text style={styles.originalPrice}>{formatPrice(product.originalPrice)}</Text>
              )}
              {product.discount > 0 && (
                <Text style={styles.savingsText}>Ahorras {formatPrice(product.originalPrice - product.price)}</Text>
              )}
            </View>

            {/* Descripción */}
            <Text style={styles.description}>{product.description}</Text>

            {/* Selector de cantidad */}
            {renderQuantitySelector()}

            {/* Información adicional */}
            <View style={styles.additionalInfo}>
              <View style={styles.infoItem}>
                <Ionicons name="shield-checkmark" size={20} color="#00ff88" />
                <Text style={styles.infoText}>{product.warranty}</Text>
              </View>
              <View style={styles.infoItem}>
                <Ionicons name="car" size={20} color="#00ff88" />
                <Text style={styles.infoText}>{product.shipping}</Text>
              </View>
            </View>

            {/* Especificaciones */}
            {renderSpecifications()}

            {/* Características */}
            {renderFeatures()}

            {/* Productos Relacionados */}
            {renderRelatedProducts()}
          </View>
        </ScrollView>

        {/* Botones de acción fijos */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.addToCartButton, isInCart && styles.addToCartButtonAdded]}
            onPress={addToCart}
            disabled={!product.inStock}
          >
            <Ionicons 
              name={isInCart ? "checkmark" : "cart"} 
              size={20} 
              color={isInCart ? "#000" : "#fff"} 
            />
            <Text style={[styles.actionButtonText, isInCart && styles.actionButtonTextAdded]}>
              {isInCart ? "En carrito" : "Agregar al carrito"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buyNowButton}
            onPress={buyNow}
            disabled={!product.inStock}
          >
            <Ionicons name="flash" size={20} color="#fff" />
            <Text style={styles.buyNowButtonText}>Comprar ahora</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGlassmorphism: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 0,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 40,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
  },
  backButton: {
    zIndex: 10,
  },
  backButtonGlassmorphism: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  headerButton: {
    zIndex: 10,
  },
  headerButtonGlassmorphism: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  imageGalleryContainer: {
    marginBottom: 20,
  },
  mainImageContainer: {
    height: height * 0.4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    position: 'relative',
  },
  mainImageEmoji: {
    fontSize: 120,
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#ef4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  discountText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  outOfStockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  outOfStockText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  thumbnailContainer: {
    marginTop: 16,
  },
  thumbnailContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbnailSelected: {
    borderColor: '#00ff88',
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
  },
  thumbnailEmoji: {
    fontSize: 24,
  },
  productInfo: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  category: {
    fontSize: 14,
    color: '#00ff88',
    fontWeight: '600',
    marginRight: 8,
  },
  manufacturer: {
    fontSize: 14,
    color: '#9ca3af',
  },
  productName: {
    fontSize: 32,
    fontWeight: '800',
    color: 'white',
    marginBottom: 12,
    lineHeight: 38,
    fontFamily: 'System',
    letterSpacing: 1.0,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
  reviewsText: {
    fontSize: 14,
    color: '#9ca3af',
    marginLeft: 4,
  },
  priceContainer: {
    marginBottom: 20,
  },
  currentPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 4,
  },
  originalPrice: {
    fontSize: 18,
    color: '#9ca3af',
    textDecorationLine: 'line-through',
    marginBottom: 4,
  },
  savingsText: {
    fontSize: 16,
    color: '#10b981',
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    color: '#e8e8e0',
    lineHeight: 24,
    marginBottom: 24,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 16,
  },
  quantityLabel: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  quantityButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonDisabled: {
    opacity: 0.5,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    paddingHorizontal: 20,
    minWidth: 50,
    textAlign: 'center',
  },
  stockText: {
    fontSize: 14,
    color: '#9ca3af',
    marginLeft: 'auto',
  },
  additionalInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#e8e8e0',
    marginLeft: 12,
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  specText: {
    fontSize: 14,
    color: '#e8e8e0',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#e8e8e0',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  actionButtons: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'rgba(15, 46, 26, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    gap: 12,
  },
  addToCartButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.4)',
    gap: 8,
  },
  addToCartButtonAdded: {
    backgroundColor: '#00ff88',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00ff88',
  },
  actionButtonTextAdded: {
    color: '#000',
  },
  buyNowButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00ff88',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  buyNowButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  // Estilos para productos relacionados
  relatedProductsContainer: {
    marginTop: 16,
  },
  relatedProductsContent: {
    paddingHorizontal: 20,
    gap: 16,
  },
  relatedProductCard: {
    width: 180,
    height: 280,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  relatedProductGradient: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  relatedProductImageContainer: {
    height: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  relatedProductEmoji: {
    fontSize: 40,
  },
  relatedDiscountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ef4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  relatedDiscountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  relatedOutOfStockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  relatedOutOfStockText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  relatedProductInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  relatedProductCategory: {
    fontSize: 12,
    color: '#00ff88',
    fontWeight: '600',
    marginBottom: 4,
  },
  relatedProductName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 6,
    lineHeight: 16,
    height: 32,
  },
  relatedRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  relatedStars: {
    flexDirection: 'row',
    marginRight: 4,
  },
  relatedRatingText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  relatedPriceContainer: {
    marginBottom: 8,
  },
  relatedCurrentPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 2,
  },
  relatedOriginalPrice: {
    fontSize: 12,
    color: '#9ca3af',
    textDecorationLine: 'line-through',
  },
  relatedAddToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.4)',
    gap: 4,
    minHeight: 32,
  },
  relatedAddToCartButtonDisabled: {
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
    borderColor: 'rgba(156, 163, 175, 0.4)',
  },
  relatedAddToCartText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#00ff88',
  },
  relatedAddToCartTextDisabled: {
    color: '#6b7280',
  },
});
