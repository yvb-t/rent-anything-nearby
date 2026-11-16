import 'package:flutter/material.dart';
import 'package:quickcart/widgets/category_card.dart';
import 'package:quickcart/widgets/product_card.dart';
import 'package:quickcart/widgets/store_card.dart';
import 'package:quickcart/widgets/banner_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[50],
      body: SafeArea(
        child: CustomScrollView(
          slivers: [
            // App Bar
            SliverAppBar(
              elevation: 0,
              backgroundColor: Colors.transparent,
              expandedHeight: 120,
              flexibleSpace: FlexibleSpaceBar(
                background: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Location Selector
                      Row(
                        children: [
                          const Icon(
                            Icons.location_on,
                            color: Colors.deepPurple,
                            size: 20,
                          ),
                          const SizedBox(width: 8),
                          Expanded(
                            child: TextField(
                              decoration: InputDecoration(
                                hintText: 'Enter your location',
                                hintStyle: TextStyle(color: Colors.grey[400]),
                                border: OutlineInputBorder(
                                  borderRadius: BorderRadius.circular(12),
                                  borderSide: BorderSide.none,
                                ),
                                filled: true,
                                fillColor: Colors.grey[100],
                                prefixIcon: Icon(
                                  Icons.search,
                                  color: Colors.grey[400],
                                ),
                                suffixIcon: IconButton(
                                  icon: const Icon(
                                    Icons.my_location,
                                    color: Colors.deepPurple,
                                  ),
                                  onPressed: () {},
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      // Search Bar with Voice
                      Row(
                        children: [
                          Expanded(
                            child: Container(
                              decoration: BoxDecoration(
                                color: Colors.grey[100],
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: TextField(
                                decoration: InputDecoration(
                                  hintText: 'Search for products, brands & more',
                                  border: InputBorder.none,
                                  contentPadding: const EdgeInsets.symmetric(
                                    horizontal: 16,
                                    vertical: 14,
                                  ),
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(width: 12),
                          Container(
                            decoration: BoxDecoration(
                              gradient: const LinearGradient(
                                colors: [Colors.purple, Colors.blueAccent],
                                begin: Alignment.topLeft,
                                end: Alignment.bottomRight,
                              ),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            child: IconButton(
                              icon: const Icon(
                                Icons.mic,
                                color: Colors.white,
                              ),
                              onPressed: () {},
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
              actions: [
                // Notification Bell
                IconButton(
                  icon: const Icon(Icons.notifications_none, color: Colors.deepPurple),
                  onPressed: () {},
                ),
              ],
            ),
            // Categories Slider
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Categories',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      height: 80,
                      child: ListView(
                        scrollDirection: Axis.horizontal,
                        children: const [
                          CategoryCard(
                            icon: Icons.local_grocery_store,
                            label: 'Groceries',
                            color: Colors.deepPurple,
                          ),
                          CategoryCard(
                            icon: Icons.nature_people,
                            label: 'Fruits & Veg',
                            color: Colors.green,
                          ),
                          CategoryCard(
                            icon: Icons.cookie,
                            label: 'Snacks',
                            color: Colors.orange,
                          ),
                          CategoryCard(
                            icon: Icons.local_pharmacy,
                            label: 'Medicines',
                            color: Colors.red,
                          ),
                          CategoryCard(
                            icon: Icons.house,
                            label: 'Household',
                            color: Colors.brown,
                          ),
                          CategoryCard(
                            icon: Icons.water_drop,
                            label: 'Dairy',
                            color: Colors.blue,
                          ),
                          CategoryCard(
                            icon: Icons.face,
                            label: 'Personal Care',
                            color: Colors.pink,
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
            // Trending Offers Banner
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Trending Offers',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      height: 120,
                      child: ListView(
                        scrollDirection: Axis.horizontal,
                        children: const [
                          BannerCard(
                            title: 'Up to 50% Off',
                            subtitle: 'On Fresh Fruits',
                            imageUrl: 'https://via.placeholder.com/300x120?text=Fruits+Offer',
                            gradientColors: [Colors.green, Colors.lightGreen],
                          ),
                          BannerCard(
                            title: 'Buy 1 Get 1 Free',
                            subtitle: 'On Selected Snacks',
                            imageUrl: 'https://via.placeholder.com/300x120?text=Snacks+Offer',
                            gradientColors: [Colors.orange, Colors.deepOrange],
                          ),
                          BannerCard(
                            title: 'Flat ₹50 Off',
                            subtitle: 'On Groceries above ₹499',
                            imageUrl: 'https://via.placeholder.com/300x120?text=Groceries+Offer',
                            gradientColors: [Colors.deepPurple, Colors.purpleAccent],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
            // Nearby Stores
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Nearby Stores',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      height: 180,
                      child: ListView(
                        scrollDirection: Axis.horizontal,
                        children: const [
                          StoreCard(
                            storeName: 'Fresh Mart',
                            rating: 4.8,
                            deliveryTime: '12 min',
                            distance: '1.2 km',
                            offer: 'Flat 20% Off',
                            imageUrl: 'https://via.placeholder.com/100x100?text=Fresh+Mart',
                          ),
                          StoreCard(
                            storeName: 'Daily Needs Store',
                            rating: 4.6,
                            deliveryTime: '15 min',
                            distance: '0.8 km',
                            offer: 'Free Delivery',
                            imageUrl: 'https://via.placeholder.com/100x100?text=Daily+Needs',
                          ),
                          StoreCard(
                            storeName: 'Green Farm Vegetables',
                            rating: 4.9,
                            deliveryTime: '10 min',
                            distance: '2.1 km',
                            offer: 'Extra 10% Off',
                            imageUrl: 'https://via.placeholder.com/100x100?text=Green+Farm',
                          ),
                          StoreCard(
                            storeName: 'Local Bazaar',
                            rating: 4.7,
                            deliveryTime: '18 min',
                            distance: '1.5 km',
                            offer: '₹50 Off on First Order',
                            imageUrl: 'https://via.placeholder.com/100x100?text=Local+Bazaar',
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
            // Daily Essentials
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Daily Essentials',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      height: 200,
                      child: ListView(
                        scrollDirection: Axis.horizontal,
                        children: const [
                          ProductCard(
                            productName: 'Apple',
                            price: '₹120/kg',
                            discount: '10%',
                            rating: 4.5,
                            deliveryTime: '15 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Apple',
                            isEssential: true,
                          ),
                          ProductCard(
                            productName: 'Milk',
                            price: '₹60/L',
                            discount: '5%',
                            rating: 4.7,
                            deliveryTime: '12 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Milk',
                            isEssential: true,
                          ),
                          ProductCard(
                            productName: 'Bread',
                            price: '₹40/loaf',
                            discount: '0%',
                            rating: 4.3,
                            deliveryTime: '10 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Bread',
                            isEssential: true,
                          ),
                          ProductCard(
                            productName: 'Eggs',
                            price: '₹80/dozen',
                            discount: '15%',
                            rating: 4.6,
                            deliveryTime: '12 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Eggs',
                            isEssential: true,
                          ),
                          ProductCard(
                            productName: 'Rice',
                            price: '₹60/kg',
                            discount: '0%',
                            rating: 4.4,
                            deliveryTime: '15 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Rice',
                            isEssential: true,
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
            // AI Smart Suggestions
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'AI Smart Suggestions',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      height: 200,
                      child: ListView(
                        scrollDirection: Axis.horizontal,
                        children: const [
                          ProductCard(
                            productName: 'Banana',
                            price: '₹60/dozen',
                            discount: '20%',
                            rating: 4.8,
                            deliveryTime: '10 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Banana',
                            aiSuggestion: true,
                            suggestionText: 'Add bananas for a healthy breakfast',
                          ),
                          ProductCard(
                            productName: 'Chips',
                            price: '₹30/pack',
                            discount: '25%',
                            rating: 4.2,
                            deliveryTime: '12 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Chips',
                            aiSuggestion: true,
                            suggestionText: 'Weekend snack combo available',
                          ),
                          ProductCard(
                            productName: 'Milk',
                            price: '₹60/L',
                            discount: '10%',
                            rating: 4.7,
                            deliveryTime: '15 min',
                            imageUrl: 'https://via.placeholder.com/120x120?text=Milk',
                            aiSuggestion: true,
                            suggestionText: 'You bought milk last week, reorder now?',
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
      // Floating Cart Button
      floatingActionButton: FloatingActionButton(
        backgroundColor: Colors.deepPurple,
        onPressed: () {},
        child: const Icon(Icons.shopping_cart),
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.endFloat,
    );
  }
}