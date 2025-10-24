import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function Explore() {
  return (
    <LinearGradient
      colors={['#000000', '#7f1d1d', '#78350f']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#9ca3af" style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>Buscar...</Text>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categorías</Text>
          <View style={styles.categoriesGrid}>
            <CategoryCard
              icon="book"
              title="Educación"
              count="120+ recursos"
              colors={['#3b82f6', '#2563eb']}
            />
            <CategoryCard
              icon="fitness"
              title="Salud"
              count="85+ recursos"
              colors={['#10b981', '#059669']}
            />
            <CategoryCard
              icon="briefcase"
              title="Negocios"
              count="95+ recursos"
              colors={['#8b5cf6', '#7c3aed']}
            />
            <CategoryCard
              icon="musical-notes"
              title="Música"
              count="150+ recursos"
              colors={['#ef4444', '#dc2626']}
            />
          </View>
        </View>

        {/* Trending */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tendencias </Text>
          <TrendingItem
            title="Desarrollo de Apps Móviles"
            category="Tecnología"
            rating={4.8}
            icon="phone-portrait"
          />
          <TrendingItem
            title="Marketing Digital"
            category="Negocios"
            rating={4.6}
            icon="megaphone"
          />
          <TrendingItem
            title="Diseño UI/UX"
            category="Diseño"
            rating={4.9}
            icon="color-palette"
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function CategoryCard({ icon, title, count, colors }: { icon: any; title: string; count: string; colors: readonly [string, string, ...string[]] }) {
  return (
    <TouchableOpacity style={styles.categoryCard} activeOpacity={0.7}>
      <LinearGradient colors={colors} style={styles.categoryGradient}>
        <Ionicons name={icon} size={32} color="white" />
        <Text style={styles.categoryTitle}>{title}</Text>
        <Text style={styles.categoryCount}>{count}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

function TrendingItem({ title, category, rating, icon }: { title: string; category: string; rating: number; icon: any }) {
  return (
    <TouchableOpacity style={styles.trendingItem} activeOpacity={0.7}>
      <LinearGradient
        colors={['#eab308', '#f59e0b']}
        style={styles.trendingIcon}
      >
        <Ionicons name={icon} size={24} color="white" />
      </LinearGradient>
      <View style={styles.trendingContent}>
        <Text style={styles.trendingTitle}>{title}</Text>
        <Text style={styles.trendingCategory}>{category}</Text>
      </View>
      <View style={styles.ratingContainer}>
        <Ionicons name="star" size={16} color="#eab308" />
        <Text style={styles.rating}>{rating}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(51, 65, 85, 0.5)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchPlaceholder: {
    color: '#9ca3af',
    fontSize: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  categoryGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  categoryTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  categoryCount: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(51, 65, 85, 0.5)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(71, 85, 105, 0.5)',
  },
  trendingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  trendingContent: {
    flex: 1,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  trendingCategory: {
    fontSize: 14,
    color: '#9ca3af',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

