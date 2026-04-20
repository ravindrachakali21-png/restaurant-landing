export const menuItems = [
  // Starters
  { id: 1, name: "Truffle Bruschetta", category: "Starters", price: 12.99, rating: 4.8, image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&q=80", description: "Toasted sourdough with black truffle, fresh tomatoes, and basil oil", badge: "Chef's Pick", veg: true },
  { id: 2, name: "Burrata & Prosciutto", category: "Starters", price: 16.99, rating: 4.9, image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?w=400&q=80", description: "Creamy burrata with aged prosciutto, fig jam, and arugula", veg: false },
  { id: 3, name: "Wild Mushroom Soup", category: "Starters", price: 10.99, rating: 4.7, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80", description: "Forest mushroom bisque with cream, thyme, and crispy shallots", veg: true },
  // Mains
  { id: 4, name: "Wagyu Beef Tenderloin", category: "Mains", price: 54.99, rating: 4.9, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80", description: "A5 Wagyu with truffle jus, roasted asparagus, and potato dauphinoise", badge: "Signature", veg: false },
  { id: 5, name: "Pan-Seared Salmon", category: "Mains", price: 32.99, rating: 4.8, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80", description: "Atlantic salmon with lemon beurre blanc, capers, and seasonal greens", veg: false },
  { id: 6, name: "Mushroom Risotto", category: "Mains", price: 24.99, rating: 4.7, image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80", description: "Arborio rice with porcini, parmesan, and white truffle oil", veg: true },
  { id: 7, name: "Lobster Linguine", category: "Mains", price: 42.99, rating: 4.9, image: "https://images.unsplash.com/photo-1563379091339-03246963d096?w=400&q=80", description: "Fresh Maine lobster with house-made pasta, cherry tomatoes, and saffron", badge: "Popular", veg: false },
  // Desserts
  { id: 8, name: "Chocolate Fondant", category: "Desserts", price: 11.99, rating: 4.9, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80", description: "Warm dark chocolate lava cake with vanilla bean ice cream and raspberry coulis", badge: "Must Try", veg: true },
  { id: 9, name: "Crème Brûlée", category: "Desserts", price: 9.99, rating: 4.8, image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80", description: "Classic French custard with caramelized sugar and seasonal berries", veg: true },
  { id: 10, name: "Tiramisu", category: "Desserts", price: 10.99, rating: 4.7, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80", description: "House-made tiramisu with espresso-soaked ladyfingers and mascarpone", veg: true },
  // Drinks
  { id: 11, name: "Signature Cocktail", category: "Drinks", price: 14.99, rating: 4.8, image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80", description: "Aged rum, elderflower, citrus, and house bitters with smoked garnish", veg: true },
  { id: 12, name: "Pressed Juices", category: "Drinks", price: 7.99, rating: 4.6, image: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=400&q=80", description: "Daily cold-pressed selection: green detox, tropical sunrise, berry blast", veg: true },
];

export const reviews = [
  { id: 1, name: "Sophia Harrington", location: "New York, USA", rating: 5, text: "An absolute culinary masterpiece. The Wagyu tenderloin was the most perfectly cooked piece of meat I've ever had. The ambiance, service, and food all exceeded my very high expectations.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", date: "March 2024" },
  { id: 2, name: "James Whitfield", location: "London, UK", rating: 5, text: "Extraordinary dining experience from start to finish. The truffle bruschetta alone was worth the trip. Staff were attentive without being intrusive. Will be back on my next visit to the city.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", date: "February 2024" },
  { id: 3, name: "Akira Tanaka", location: "Tokyo, Japan", rating: 5, text: "I've dined at Michelin-starred restaurants across the world, and Saveur holds its own remarkably well. The lobster linguine was divine, and the chocolate fondant was pure perfection.", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80", date: "January 2024" },
  { id: 4, name: "Priya Mehta", location: "Mumbai, India", rating: 5, text: "As a vegetarian, I was worried there wouldn't be much for me, but the mushroom risotto was absolutely incredible. Even my non-veg friends envied my plate! Stunning restaurant.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80", date: "December 2023" },
];

export const offers = [
  { id: 1, title: "Weekend Brunch", subtitle: "Every Sat & Sun", description: "Enjoy our exclusive brunch menu with complimentary mimosas. Available 10AM–2PM with live jazz.", discount: "30% OFF", color: "from-amber-500 to-orange-600", image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&q=80" },
  { id: 2, title: "Chef's Tasting Menu", subtitle: "7-Course Experience", description: "Let our Executive Chef take you on a gastronomic journey. Pairs available with sommelier-selected wines.", discount: "₹4999 Only", color: "from-stone-700 to-stone-900", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" },
  { id: 3, title: "Date Night Package", subtitle: "For Two", description: "Romantic 4-course dinner with candlelit table, a bottle of champagne, and a dessert platter for two.", discount: "Save ₹1500", color: "from-rose-500 to-pink-700", image: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=80" },
];

export const categories = ["All", "Starters", "Mains", "Desserts", "Drinks"];
