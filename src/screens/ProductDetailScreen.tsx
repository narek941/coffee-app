import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../utils/constants';
import { RootStackParamList } from '../types';
import { fetchProductById } from '../lib/supabase-helpers';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Ionicons } from '@expo/vector-icons';

type ProductDetailScreenRouteProp = RouteProp<RootStackParamList, 'ProductDetail'>;

const ProductDetailScreen: React.FC = () => {
  const route = useRoute<ProductDetailScreenRouteProp>();
  const { productId } = route.params;
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedCustomizations, setSelectedCustomizations] = useState<{
    ice_version?: boolean;
    cheese_foam?: boolean;
    milk?: string;
    sugar?: string;
  }>({});

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      const prod = await fetchProductById(productId);
      setProduct(prod);
      if (prod?.sizes && prod.sizes.length > 0) {
        const firstSize = prod.sizes[0];
        setSelectedSize(typeof firstSize === 'string' ? firstSize : firstSize.label);
      }
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentPrice = () => {
    if (!product) return 0;
    if (product.sizes && product.sizes.length > 0) {
      const size = product.sizes.find(s => 
        (typeof s === 'string' ? s : s.label) === selectedSize
      );
      if (size && typeof size !== 'string') {
        return size.price;
      }
    }
    return product.price;
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, 1, selectedSize || undefined);
  };

  const toggleCustomization = (key: 'ice_version' | 'cheese_foam') => {
    setSelectedCustomizations(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2C1810" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Product not found</Text>
      </View>
    );
  }

  const currentPrice = getCurrentPrice();
  const sizes = product.sizes || [];

  return (
    <ScrollView style={styles.container}>
      {product.image_url && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image_url }} style={styles.image} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.3)']}
            style={styles.imageGradient}
          />
        </View>
      )}

      <View style={styles.content}>
        <BlurView intensity={15} tint="light" style={styles.titleBlur}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{currentPrice} ₽</Text>
        </BlurView>

        {/* Nutritional Information */}
        {product.nutritional_info && (
          <BlurView intensity={20} tint="light" style={styles.nutritionalBlur}>
            <View style={styles.nutritionalSection}>
              {product.nutritional_info.caffeine !== undefined && (
                <View style={styles.nutritionalItem}>
                  <Text style={styles.nutritionalValue}>
                    {product.nutritional_info.caffeine} мг
                  </Text>
                  <Text style={styles.nutritionalLabel}>кофеин</Text>
                </View>
              )}
              {product.nutritional_info.calories !== undefined && (
                <View style={styles.nutritionalItem}>
                  <Text style={styles.nutritionalValue}>
                    {product.nutritional_info.calories} ккал
                  </Text>
                  <Text style={styles.nutritionalLabel}>энергия</Text>
                </View>
              )}
              {product.nutritional_info.proteins !== undefined && (
                <View style={styles.nutritionalItem}>
                  <Text style={styles.nutritionalValue}>
                    {product.nutritional_info.proteins} г
                  </Text>
                  <Text style={styles.nutritionalLabel}>белки</Text>
                </View>
              )}
              {product.nutritional_info.fats !== undefined && (
                <View style={styles.nutritionalItem}>
                  <Text style={styles.nutritionalValue}>
                    {product.nutritional_info.fats} г
                  </Text>
                  <Text style={styles.nutritionalLabel}>жиры</Text>
                </View>
              )}
              {product.nutritional_info.carbs !== undefined && (
                <View style={styles.nutritionalItem}>
                  <Text style={styles.nutritionalValue}>
                    {product.nutritional_info.carbs} г
                  </Text>
                  <Text style={styles.nutritionalLabel}>углеводы</Text>
                </View>
              )}
            </View>
          </BlurView>
        )}

        {/* Composition */}
        {product.composition && product.composition.length > 0 && (
          <BlurView intensity={20} tint="light" style={styles.sectionBlur}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Состав</Text>
              {product.composition.map((item, index) => (
                <Text key={index} style={styles.compositionItem}>
                  • {item}
                </Text>
              ))}
            </View>
          </BlurView>
        )}

        {/* Customizations */}
        <BlurView intensity={20} tint="light" style={styles.sectionBlur}>
          <View style={styles.section}>
            {product.customizations?.ice_version && (
              <TouchableOpacity
                style={[
                  styles.customizationButton,
                  selectedCustomizations.ice_version && styles.customizationButtonActive,
                ]}
                onPress={() => toggleCustomization('ice_version')}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.customizationText,
                    selectedCustomizations.ice_version && styles.customizationTextActive,
                  ]}
                >
                  Айс версия
                </Text>
              </TouchableOpacity>
            )}

            {product.customizations?.cheese_foam && (
              <TouchableOpacity
                style={[
                  styles.customizationButton,
                  selectedCustomizations.cheese_foam && styles.customizationButtonActive,
                ]}
                onPress={() => toggleCustomization('cheese_foam')}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.customizationText,
                    selectedCustomizations.cheese_foam && styles.customizationTextActive,
                  ]}
                >
                  Сырная пенка и мусс
                </Text>
              </TouchableOpacity>
            )}

            {product.customizations?.milk && product.customizations.milk.length > 0 && (
              <View style={styles.customizationSection}>
                <Text style={styles.customizationLabel}>Молоко</Text>
                <View style={styles.optionsContainer}>
                  {product.customizations.milk.map((milk) => (
                    <TouchableOpacity
                      key={milk}
                      style={[
                        styles.optionButton,
                        selectedCustomizations.milk === milk && styles.optionButtonActive,
                      ]}
                      onPress={() =>
                        setSelectedCustomizations(prev => ({ ...prev, milk }))
                      }
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          selectedCustomizations.milk === milk && styles.optionTextActive,
                        ]}
                      >
                        {milk}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View>
        </BlurView>

        {/* Sizes */}
        {sizes.length > 0 && (
          <BlurView intensity={20} tint="light" style={styles.sectionBlur}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Размер</Text>
              <View style={styles.sizesContainer}>
                {sizes.map((size) => {
                  const sizeLabel = typeof size === 'string' ? size : size.label;
                  const sizeVolume = typeof size === 'string' ? undefined : size.volume;
                  const sizePrice = typeof size === 'string' ? undefined : size.price;
                  const priceDiff = typeof size === 'string' ? undefined : size.price_difference;
                  const isSelected = selectedSize === sizeLabel;

                  return (
                    <TouchableOpacity
                      key={sizeLabel}
                      style={[
                        styles.sizeButton,
                        isSelected && styles.sizeButtonActive,
                      ]}
                      onPress={() => setSelectedSize(sizeLabel)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.sizeLabel,
                          isSelected && styles.sizeLabelActive,
                        ]}
                      >
                        {sizeLabel}
                      </Text>
                      {sizeVolume && (
                        <Text
                          style={[
                            styles.sizeVolume,
                            isSelected && styles.sizeVolumeActive,
                          ]}
                        >
                          {sizeVolume}
                        </Text>
                      )}
                      {priceDiff && priceDiff > 0 && (
                        <Text
                          style={[
                            styles.sizePriceDiff,
                            isSelected && styles.sizePriceDiffActive,
                          ]}
                        >
                          + {priceDiff} ₽
                        </Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </BlurView>
        )}

        {product.description && (
          <BlurView intensity={20} tint="light" style={styles.sectionBlur}>
            <View style={styles.section}>
              <Text style={styles.description}>{product.description}</Text>
            </View>
          </BlurView>
        )}

        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart} activeOpacity={0.9}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            style={styles.addToCartGradient}
          >
            <Text style={styles.addToCartText}>Добавить в корзину</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // #F2F7F9 - main light background
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background, // #F2F7F9 - main light background
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background, // #F2F7F9 - main light background
  },
  errorText: {
    fontSize: 16,
    color: COLORS.textLight,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '30%',
  },
  content: {
    padding: 20,
    marginTop: -20,
  },
  titleBlur: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.transparentLight,
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  nutritionalBlur: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.transparentLight,
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  nutritionalSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  nutritionalItem: {
    width: '20%',
    alignItems: 'center',
    marginBottom: 12,
  },
  nutritionalValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  nutritionalLabel: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  sectionBlur: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.transparentLight,
    shadowColor: COLORS.textDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  section: {
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  compositionItem: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 8,
    lineHeight: 20,
  },
  customizationSection: {
    marginBottom: 16,
  },
  customizationLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  customizationButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.transparentLight,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  customizationButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  customizationText: {
    fontSize: 16,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  customizationTextActive: {
    color: COLORS.white,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  optionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.transparentLight,
    marginRight: 12,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  optionButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  optionText: {
    fontSize: 16,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  optionTextActive: {
    color: COLORS.white,
  },
  sizesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sizeButton: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: COLORS.transparentLight,
    marginRight: 12,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    minWidth: 100,
    alignItems: 'center',
  },
  sizeButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  sizeLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textLight,
    marginBottom: 4,
  },
  sizeLabelActive: {
    color: COLORS.white,
  },
  sizeVolume: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 4,
  },
  sizeVolumeActive: {
    color: COLORS.white,
    opacity: 0.8,
  },
  sizePriceDiff: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textLight,
  },
  sizePriceDiffActive: {
    color: COLORS.white,
  },
  description: {
    fontSize: 16,
    color: COLORS.textLight,
    lineHeight: 24,
  },
  addToCartButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  addToCartGradient: {
    padding: 16,
    alignItems: 'center',
  },
  addToCartText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProductDetailScreen;
