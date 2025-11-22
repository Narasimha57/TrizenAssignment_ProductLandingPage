import Product from "../models/ProductSchema.js";

const sampleData = async () => {
  try {
     await Product.deleteMany(); 
    const count = await Product.countDocuments();
    if (count === 0) {
      const sampleProducts = [
        {
          id: 1,
          name: "Smartphone Max 20",
          category: "Electronics",
          price: 699.99,
          rating: 4.5,
          imageUrl: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bW9iaWxlJTIwcGhvbmV8ZW58MHx8MHx8fDA%3D",
        },
        {
          id: 2,
          name: "Laptop Pro 15",
          category: "Electronics",
          price: 1299.99,
          rating: 4.7,
          imageUrl: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wc3xlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          id: 3,
          name: "Wireless Headphones",
          category: "Electronics",
          price: 149.99,
          rating: 4.3,
          imageUrl: "https://images.unsplash.com/photo-1684703147716-014da6a31aa3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2lyZWxlc3MlMjBoZWFkcGhvbmV8ZW58MHx8MHx8fDA%3D",
        },
        {
          id: 4,
          name: "Smart Watch Series 5",
          category: "Electronics",
          price: 299.99,
          rating: 4.6,
          imageUrl: "https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnR3YXRjaHxlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          id: 5,
          name: "Running Shoes",
          category: "Fashion",
          price: 89.99,
          rating: 4.2,
          imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cnVubmluZyUyMHNob2V8ZW58MHx8MHx8fDA%3D",
        },
        {
          id: 6,
          name: "Winter Jacket",
          category: "Fashion",
          price: 199.99,
          rating: 4.4,
          imageUrl: "https://images.unsplash.com/photo-1706765779494-2705542ebe74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8V2ludGVyJTIwSmFja2V0fGVufDB8fDB8fHww",
        },
        {
          id: 7,
          name: "Coffee Maker Deluxe",
          category: "Home",
          price: 79.99,
          rating: 4.1,
          imageUrl: "https://images.unsplash.com/photo-1707241358597-bafcc8a8e73d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29mZmVlJTIwbWFrZXJ8ZW58MHx8MHx8fDA%3D",
        },
        {
          id: 8,
          name: "Blender Pro",
          category: "Home",
          price: 59.99,
          rating: 4.0,
          imageUrl: "https://images.unsplash.com/photo-1577495917765-9497a0de7caa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmxlbmRlcnxlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          id: 9,
          name: "Gaming Console",
          category: "Electronics",
          price: 499.99,
          rating: 4.8,
          imageUrl: "https://images.unsplash.com/photo-1604846887565-640d2f52d564?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwY29uc29sZXxlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          id: 10,
          name: "Tablet Ultra",
          category: "Electronics",
          price: 799.99,
          rating: 4.5,
          imageUrl: "https://images.unsplash.com/photo-1623126908029-58cb08a2b272?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGFibGV0fGVufDB8fDB8fHww",
        },
        {
          id: 11,
          name: "Denim Jeans",
          category: "Fashion",
          price: 69.99,
          rating: 4.3,
          imageUrl: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRlbmltJTIwamVhbnN8ZW58MHx8MHx8fDA%3D",
        },
        {
          id: 12,
          name: "Sunglasses Premium",
          category: "Fashion",
          price: 129.99,
          rating: 4.6,
          imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VuZ2xhc3Nlc3xlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          id: 13,
          name: "Backpack Travel",
          category: "Fashion",
          price: 49.99,
          rating: 4.2,
          imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFja3BhY2t8ZW58MHx8MHx8fDA%3D",
        },
        {
          id: 14,
          name: "Digital Camera",
          category: "Electronics",
          price: 899.99,
          rating: 4.7,
          imageUrl: "https://images.unsplash.com/photo-1603208234872-619ffa1209cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGlnaXRhbCUyMGNhbWVyYXxlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          id: 15,
          name: "Office Chair",
          category: "Home",
          price: 249.99,
          rating: 4.4,
          imageUrl: "https://plus.unsplash.com/premium_photo-1671656349007-0c41dab52c96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b2ZmaWNlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D",
        },
      ];

      await Product.insertMany(sampleProducts);
      console.log("Sample data inserted");
    }
  } catch (error) {
    console.error("Error inserted data:", error);
  }
};

export default sampleData;