import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  imageUrl?: string; // URL opcional para imagen real
  rating: number;
  reviews: number;
  stock: number;
  category: string;
  description: string;
  inStock: boolean;
  discount: number;
}

const { width } = Dimensions.get('window');

export default function Products() {
  const router = useRouter();
  const [cart, setCart] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState<number>(0);

  // Imágenes del carrusel de categorías
  const carouselImages = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=400&fit=crop',
      title: 'Smartphones',
      subtitle: 'Los mejores dispositivos móviles'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=400&fit=crop',
      title: 'Laptops',
      subtitle: 'Potencia para el trabajo y creatividad'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=400&fit=crop',
      title: 'Audio',
      subtitle: 'Experiencia de sonido premium'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=400&fit=crop',
      title: 'Wearables',
      subtitle: 'Tecnología que te acompaña'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=400&fit=crop',
      title: 'Tablets',
      subtitle: 'Creatividad sin límites'
    }
  ];

  // Auto-scroll del carrusel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCarouselIndex((prevIndex) => 
        (prevIndex + 1) % carouselImages.length
      );
    }, 3000); // Cambia cada 3 segundos

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  // Datos de productos de ejemplo
  const products = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      price: 1299,
      originalPrice: 1499,
      image: '',
      imageUrl: 'https://images.unsplash.com/photo-1592899677977-9c8c8b8b8b8b?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 1247,
      stock: 15,
      category: 'Smartphones',
      description: 'El smartphone más avanzado con cámara profesional',
      inStock: true,
      discount: 13
    },
    {
      id: 2,
      name: 'MacBook Pro M3',
      price: 1999,
      originalPrice: 2199,
      image: '💻',
      imageUrl: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 892,
      stock: 8,
      category: 'Laptops',
      description: 'Potencia profesional para creativos',
      inStock: true,
      discount: 9
    },
    {
      id: 3,
      name: 'AirPods Pro 2',
      price: 249,
      originalPrice: 299,
      image: '🎧',
      imageUrl: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 2156,
      stock: 25,
      category: 'Audio',
      description: 'Cancelación de ruido adaptativa',
      inStock: true,
      discount: 17
    },
    {
      id: 4,
      name: 'Apple Watch Series 9',
      price: 399,
      originalPrice: 449,
      image: '⌚',
      rating: 4.6,
      reviews: 1834,
      stock: 0,
      category: 'Wearables',
      description: 'Tu compañero de salud y fitness',
      inStock: false,
      discount: 11
    },
    {
      id: 5,
      name: 'iPad Pro 12.9"',
      price: 1099,
      originalPrice: 1299,
      image: '📱',
      rating: 4.8,
      reviews: 743,
      stock: 12,
      category: 'Tablets',
      description: 'Creatividad sin límites',
      inStock: true,
      discount: 15
    },
    {
      id: 6,
      name: 'Samsung Galaxy S24 Ultra',
      price: 1199,
      originalPrice: 1399,
      image: '📱',
      rating: 4.7,
      reviews: 1567,
      stock: 20,
      category: 'Smartphones',
      description: 'Fotografía profesional con IA',
      inStock: true,
      discount: 14
    }
  ];

  const addToCart = (productId: number) => {
    setCart(prev => [...prev, productId]);
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(id => id !== productId));
  };

  const isInCart = (productId: number) => cart.includes(productId);

  const viewProduct = (product: Product) => {
    router.push(`/product-detail?productId=${product.id}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-HN', {
      style: 'currency',
      currency: 'HNL',
      minimumFractionDigits: 0
    }).format(price);
  };

  // Filtrar productos por categoría y búsqueda
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Obtener categorías únicas
  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))];

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <ScrollView 
      style={styles.mainContainer}
      showsVerticalScrollIndicator={false}
      scrollEnabled={true}
      bounces={true}
      alwaysBounceVertical={true}
    >
      <LinearGradient
        colors={['#0f2e1a', '#1e4b2e', '#2d5a3d']}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
        
        </View>
        <View style={styles.headerRightContainer}>
          <View style={styles.searchInputContainer}>
            <Ionicons name="search" size={20} color="#9ca3af" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar productos..."
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                <Ionicons name="close-circle" size={20} color="#9ca3af" />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications" size={24} color="#fff" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cartButton}>
            <Ionicons name="bag" size={24} color="#fff" />
            {cart.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cart.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>



      {/* Carrusel de Categorías */}
      <View style={styles.carouselContainer}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.carousel}
          contentOffset={{ x: currentCarouselIndex * width, y: 0 }}
          scrollEnabled={false} // Deshabilitamos el scroll manual para que solo sea automático
        >
          {carouselImages.map((item, index) => (
            <View key={item.id} style={styles.carouselItem}>
              <Image
                source={{ uri: item.image }}
                style={styles.carouselImage}
                resizeMode="cover"
              />
              <LinearGradient
                colors={['transparent', 'rgba(0, 0, 0, 0.7)']}
                style={styles.carouselGradient}
              >
                <View style={styles.carouselContent}>
                  <Text style={styles.carouselTitle}>{item.title}</Text>
                  <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>
                </View>
              </LinearGradient>
            </View>
          ))}
        </ScrollView>
        
        {/* Indicadores del carrusel */}
        <View style={styles.carouselIndicators}>
          {carouselImages.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === currentCarouselIndex && styles.activeIndicator
              ]}
            />
          ))}
        </View>
      </View>

      {/* Carrusel de Productos Destacados */}
      <View style={styles.featuredProductsContainer}>
        <Text style={styles.featuredProductsTitle}> Destacados</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.featuredProductsScroll}
          contentContainerStyle={styles.featuredProductsContent}
          scrollEnabled={true}
          bounces={true}
          alwaysBounceHorizontal={true}
          decelerationRate="fast"
          snapToInterval={136}
          snapToAlignment="start"
        >
          {products.slice(0, 6).map((product) => (
            <TouchableOpacity
              key={`featured-${product.id}`}
              style={styles.featuredProductItem}
              onPress={() => viewProduct(product)}
              activeOpacity={0.7}
            >
              <View style={styles.featuredProductImageContainer}>
                {product.imageUrl ? (
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={styles.featuredProductImage}
                    resizeMode="cover"
                  />
                ) : (
                  <Text style={styles.featuredProductEmoji}>{product.image}</Text>
                )}
                {product.discount > 0 && (
                  <View style={styles.featuredDiscountBadge}>
                    <Text style={styles.featuredDiscountText}>-{product.discount}%</Text>
                  </View>
                )}
              </View>
              <Text style={styles.featuredProductName} numberOfLines={1}>{product.name}</Text>
              <Text style={styles.featuredProductPrice}>{formatPrice(product.price)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>


      {/* Tabla de Categorías */}
      <View style={styles.categoriesTableContainer}>
        <Text style={styles.categoriesTableTitle}>Categorías</Text>
        <View style={styles.categoriesTable}>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryTableButton,
                selectedCategory === category && styles.categoryTableButtonActive
              ]}
              onPress={() => handleCategoryFilter(category)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.categoryTableButtonText,
                selectedCategory === category && styles.categoryTableButtonTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Filtros */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.filterButton,
                selectedCategory === category && styles.filterButtonActive
              ]}
              onPress={() => handleCategoryFilter(category)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.filterButtonText,
                selectedCategory === category && styles.filterButtonTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Lista de Productos */}
      <ScrollView 
        style={styles.productsContainer} 
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        bounces={true}
        alwaysBounceVertical={true}
        contentContainerStyle={styles.productsScrollContent}
      >
        <View style={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onRemoveFromCart={removeFromCart}
              onViewProduct={viewProduct}
              isInCart={isInCart(product.id)}
              formatPrice={formatPrice}
            />
          ))}
        </View>
        
        {/* Mensaje cuando no hay productos */}
        {filteredProducts.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>No se encontraron productos</Text>
            <Text style={styles.emptyDescription}>
              {searchQuery ? 
                `No hay resultados para "${searchQuery}"${selectedCategory !== 'Todos' ? ` en ${selectedCategory}` : ''}` :
                `No hay productos en la categoría "${selectedCategory}"`
              }
            </Text>
            {(searchQuery || selectedCategory !== 'Todos') && (
              <TouchableOpacity 
                style={styles.clearFiltersButton}
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory('Todos');
                }}
              >
                <Text style={styles.clearFiltersText}>Limpiar filtros</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

      </ScrollView>
      </LinearGradient>
    </ScrollView>
  );
}

function ProductCard({ product, onAddToCart, onRemoveFromCart, onViewProduct, isInCart, formatPrice }: any) {
  return (
    <View style={styles.productCard}>
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
        style={styles.productCardGradient}
      >
        {/* Imagen del Producto */}
        <View style={styles.productImageContainer}>
          {product.imageUrl ? (
            <Image
              source={{ uri: product.imageUrl }}
              style={styles.productImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.productEmoji}>{product.image}</Text>
          )}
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

        {/* Información del Producto */}
        <View style={styles.productInfo}>
          <Text style={styles.productCategory}>{product.category}</Text>
          <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
          <Text style={styles.productDescription} numberOfLines={2}>{product.description}</Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <View style={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <Ionicons
                  key={i}
                  name={i < Math.floor(product.rating) ? "star" : "star-outline"}
                  size={12}
                  color="#ffc107"
                />
              ))}
            </View>
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewsText}>({product.reviews})</Text>
          </View>

          {/* Precios */}
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>{formatPrice(product.price)}</Text>
            {product.originalPrice > product.price && (
              <Text style={styles.originalPrice}>{formatPrice(product.originalPrice)}</Text>
            )}
          </View>

          {/* Botones de Acción */}
          <View style={styles.actionButtonsContainer}>
            {/* Botón Ver Producto */}
            <TouchableOpacity
              style={styles.viewProductButton}
              onPress={() => onViewProduct(product)}
              activeOpacity={0.7}
            >
              <Ionicons name="eye" size={16} color="#00ff88" />
              <Text style={styles.viewProductButtonText}>Ver</Text>
            </TouchableOpacity>

            {/* Botón de Carrito */}
            <TouchableOpacity
              style={[
                styles.addToCartButton,
                isInCart ? styles.cartButtonAdded : styles.cartButtonNormal,
                !product.inStock && styles.cartButtonDisabled
              ]}
              onPress={() => {
                if (product.inStock) {
                  isInCart ? onRemoveFromCart(product.id) : onAddToCart(product.id);
                }
              }}
              disabled={!product.inStock}
            >
              <Ionicons
                name={isInCart ? "checkmark" : "add"}
                size={20}
                color={isInCart ? "#000" : "#fff"}
              />
              <Text style={[
                styles.cartButtonText,
                isInCart && styles.cartButtonTextAdded
              ]}>
                {isInCart ? "En carrito" : product.inStock ? "Agregar" : "Agotado"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    minHeight: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 12,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    fontFamily: 'System',
    letterSpacing: 1.0,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ff4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginRight: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ff6b35',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  // Estilos del buscador
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    minWidth: 200,
    maxWidth: 250,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  clearButton: {
    marginLeft: 8,
    padding: 4,
  },
  // Estilos de la tabla de categorías
  categoriesTableContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  categoriesTableTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
    fontFamily: 'System',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  categoriesTable: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryTableButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    minWidth: 80,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryTableButtonActive: {
    backgroundColor: 'rgba(0, 255, 136, 0.9)',
    borderColor: 'rgba(0, 255, 136, 0.5)',
  },
  categoryTableButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  categoryTableButtonTextActive: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '800',
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  filters: {
    gap: 12,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  filterButtonActive: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  filterButtonText: {
    color: '#e8e8e0',
    fontSize: 14,
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: '600',
  },
  productsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  productsScrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  productCard: {
    width: (width - 60) / 2,
    height: 320, // Altura fija para todas las tarjetas
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
    flex: 0, // Evita que se estire
  },
  productCardGradient: {
    flex: 1, // Ocupa todo el espacio de la tarjeta
    borderRadius: 16,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  productImageContainer: {
    height: 100, // Altura fija para la imagen
    width: '100%', // Ancho completo del contenedor
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: 'transparent',
    flexShrink: 0, // No se comprime
  },
  productEmoji: {
    fontSize: 48,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ff4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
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
  },
  outOfStockText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  productInfo: {
    padding: 12, // Reducido para optimizar espacio
    width: '100%', // Ancho completo
    flex: 1, // Ocupa el espacio restante después de la imagen
    justifyContent: 'space-between', // Distribuye el contenido
  },
  productCategory: {
    fontSize: 12,
    color: '#00ff88',
    fontWeight: '600',
    marginBottom: 4,
  },
  productName: {
    fontSize: 14, // Reducido para ajustarse mejor
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4, // Reducido
    lineHeight: 18, // Reducido
    flex: 1, // Ocupa el espacio disponible
  },
  productDescription: {
    fontSize: 11, // Reducido
    color: '#9ca3af',
    marginBottom: 6, // Reducido
    lineHeight: 14, // Reducido
    flex: 1, // Ocupa el espacio disponible
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6, // Reducido
    flexShrink: 0, // No se comprime
  },
  stars: {
    flexDirection: 'row',
    marginRight: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
    marginRight: 4,
  },
  reviewsText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8, // Reducido
    flexShrink: 0, // No se comprime
  },
  currentPrice: {
    fontSize: 16, // Reducido para ajustarse mejor
    fontWeight: 'bold',
    color: '#00ff88',
    marginRight: 6, // Reducido
  },
  originalPrice: {
    fontSize: 12, // Reducido
    color: '#9ca3af',
    textDecorationLine: 'line-through',
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8, // Reducido
    paddingHorizontal: 8, // Agregado
    borderRadius: 10, // Reducido
    gap: 4, // Reducido
    flex: 1, // Ocupa el espacio disponible
  },
  cartButtonNormal: {
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.5)',
  },
  cartButtonAdded: {
    backgroundColor: '#00ff88',
  },
  cartButtonDisabled: {
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
    borderColor: 'rgba(156, 163, 175, 0.5)',
  },
  cartButtonText: {
    fontSize: 12, // Reducido
    fontWeight: '600',
    color: '#00ff88',
  },
  cartButtonTextAdded: {
    color: '#000',
  },
  // Estilos para botones de acción
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 6, // Reducido
    marginTop: 'auto', // Empuja los botones hacia abajo
    flexShrink: 0, // No se comprime
  },
  viewProductButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8, // Reducido
    paddingHorizontal: 8, // Reducido
    borderRadius: 10, // Reducido
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.3)',
    flex: 1,
    gap: 3, // Reducido
  },
  viewProductButtonText: {
    fontSize: 12, // Reducido
    fontWeight: '600',
    color: '#00ff88',
  },
  // Estilos para estado vacío
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 24,
  },
  clearFiltersButton: {
    marginTop: 20,
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 136, 0.4)',
  },
  clearFiltersText: {
    color: '#00ff88',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  // Estilos del carrusel
  carouselContainer: {
    height: 200, // Aumentado de 140 a 200
    marginBottom: 12,
    position: 'relative',
    marginHorizontal: 20, // Agregar márgenes laterales
    borderRadius: 20, // Bordes redondeados
    overflow: 'hidden', // Para que las imágenes respeten los bordes
  },
  carousel: {
    height: 200, // Aumentado de 140 a 200
    borderRadius: 20, // Bordes redondeados
  },
  carouselItem: {
    width: width - 40, // Ajustado para los márgenes
    height: 200, // Aumentado de 140 a 200
    position: 'relative',
    borderRadius: 20, // Bordes redondeados
    overflow: 'hidden', // Para que las imágenes respeten los bordes
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  carouselGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100, // Aumentado de 70 a 100
    justifyContent: 'flex-end',
    paddingBottom: 20, // Aumentado de 15 a 20
    paddingHorizontal: 20,
    borderRadius: 20, // Bordes redondeados
  },
  carouselContent: {
    alignItems: 'center',
  },
  carouselTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 2,
    textAlign: 'center',
    fontFamily: 'System',
    letterSpacing: 1.0,
    textShadowColor: 'rgba(0, 255, 136, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  carouselSubtitle: {
    fontSize: 14,
    color: '#e0e0e0',
    textAlign: 'center',
    opacity: 0.9,
    fontFamily: 'System',
    fontWeight: '400',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 255, 136, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  carouselIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 12, // Aumentado de 8 a 12
    left: 0,
    right: 0,
    gap: 8, // Aumentado de 6 a 8
  },
  indicator: {
    width: 8, // Aumentado de 6 a 8
    height: 8, // Aumentado de 6 a 8
    borderRadius: 4, // Aumentado de 3 a 4
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  activeIndicator: {
    backgroundColor: '#00ff88',
    width: 24, // Aumentado de 18 a 24
  },
  // Estilos del carrusel de productos destacados
  featuredProductsTitleContainer: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  featuredProductsTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'System',
    letterSpacing: 1.2,
    textShadowColor: 'rgba(0, 255, 136, 0.4)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 12,
    marginBottom: 16,
  },
  featuredProductsContainer: {
    marginTop: 12,
    marginBottom: 12,
    paddingHorizontal: 0,
  },
  featuredProductsScroll: {
    paddingLeft: 20,
  },
  featuredProductsContent: {
    paddingRight: 20,
    gap: 16,
    alignItems: 'center',
  },
  featuredProductItem: {
    alignItems: 'center',
    width: 120, // Aumentado para que quepa la imagen
    height: 180, // Aumentado para que quepa todo el contenido
  },
  featuredProductImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50, // Imagen completamente redonda
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    position: 'relative',
    borderWidth: 2,
    borderColor: 'rgba(0, 255, 136, 0.3)',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  featuredProductImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50, // Imagen completamente redonda
  },
  featuredProductEmoji: {
    fontSize: 48,
  },
  featuredDiscountBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ff4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  featuredDiscountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  featuredProductName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 4,
    lineHeight: 14,
  },
  featuredProductPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ff88',
    textAlign: 'center',
  },
});
