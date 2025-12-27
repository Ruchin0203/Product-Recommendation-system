import React, { useState } from "react";
import {
  Search,
  Star,
  ShoppingCart,
  Package,
  Smartphone,
  Laptop,
  Headphones,
  Watch,
} from "lucide-react";

const ProductRecommendationSystem = () => {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const allProducts = [
    { id: 1, name: "iPhone 15 Pro", category: "smartphones", price: 999, description: "Latest iPhone with A17 Pro chip and titanium design", brand: "Apple", rating: 4.8, reviews: 1247, features: ["A17 Pro", "48MP Camera", "Titanium"] },
    { id: 2, name: "Samsung Galaxy S24 Ultra", category: "smartphones", price: 1199, description: "Premium Android flagship with S Pen and AI features", brand: "Samsung", rating: 4.7, reviews: 982, features: ["200MP Camera", "S Pen", "AI Features"] },
    { id: 3, name: "Google Pixel 8 Pro", category: "smartphones", price: 899, description: "Google's flagship with best-in-class camera", brand: "Google", rating: 4.6, reviews: 756, features: ["Tensor G3", "Magic Eraser", "7 Years Updates"] },
    { id: 4, name: "OnePlus 12", category: "smartphones", price: 799, description: "Flagship killer with blazing fast charging", brand: "OnePlus", rating: 4.5, reviews: 634, features: ["100W Charging", "120Hz Display"] },
    { id: 5, name: "iPhone 14", category: "smartphones", price: 699, description: "Previous generation iPhone with great value", brand: "Apple", rating: 4.6, reviews: 2103, features: ["A15 Bionic", "5G Ready"] },
    { id: 6, name: "MacBook Pro 16\" M3", category: "laptops", price: 2499, description: "Ultimate pro laptop for creative professionals", brand: "Apple", rating: 4.9, reviews: 567, features: ["M3 Max", "22hr Battery"] },
    { id: 7, name: "Dell XPS 15", category: "laptops", price: 1799, description: "Premium Windows laptop with OLED display", brand: "Dell", rating: 4.6, reviews: 834, features: ["OLED Display", "RTX 4060"] },
    { id: 8, name: "Lenovo ThinkPad X1", category: "laptops", price: 1599, description: "Business laptop built for productivity", brand: "Lenovo", rating: 4.7, reviews: 1092, features: ["Military-Grade", "Privacy Screen"] },
    { id: 9, name: "ASUS ROG Zephyrus", category: "laptops", price: 1899, description: "Compact gaming powerhouse", brand: "ASUS", rating: 4.8, reviews: 723, features: ["RTX 4070", "14-inch QHD"] },
    { id: 10, name: "HP Spectre x360", category: "laptops", price: 1399, description: "Convertible laptop with gem-cut design", brand: "HP", rating: 4.5, reviews: 445, features: ["2-in-1", "OLED Touch"] },
    { id: 11, name: "Sony WH-1000XM5", category: "headphones", price: 399, description: "Industry-leading noise cancellation", brand: "Sony", rating: 4.8, reviews: 3421, features: ["Best ANC", "30hr Battery"] },
    { id: 12, name: "AirPods Pro 2", category: "headphones", price: 249, description: "Apple's premium earbuds with spatial audio", brand: "Apple", rating: 4.7, reviews: 5234, features: ["Active ANC", "Spatial Audio"] },
    { id: 13, name: "Bose QuietComfort Ultra", category: "headphones", price: 429, description: "Premium over-ear with immersive audio", brand: "Bose", rating: 4.6, reviews: 1876, features: ["Spatial Audio", "24hr Battery"] },
    { id: 14, name: "Sennheiser Momentum 4", category: "headphones", price: 379, description: "Audiophile-grade wireless headphones", brand: "Sennheiser", rating: 4.7, reviews: 892, features: ["60hr Battery", "Premium Sound"] },
    { id: 15, name: "JBL Tune 770NC", category: "headphones", price: 129, description: "Budget-friendly with active noise cancelling", brand: "JBL", rating: 4.4, reviews: 2134, features: ["70hr Battery", "ANC"] },
    { id: 16, name: "Apple Watch Ultra 2", category: "smartwatches", price: 799, description: "Rugged smartwatch for extreme sports", brand: "Apple", rating: 4.9, reviews: 1432, features: ["Titanium", "Dive Computer"] },
    { id: 17, name: "Samsung Galaxy Watch 6", category: "smartwatches", price: 299, description: "Feature-rich with health tracking", brand: "Samsung", rating: 4.6, reviews: 2341, features: ["Body Composition", "Wear OS"] },
    { id: 18, name: "Garmin Fenix 7", category: "smartwatches", price: 699, description: "Multi-sport GPS watch for athletes", brand: "Garmin", rating: 4.8, reviews: 1567, features: ["Solar Charging", "18-day Battery"] },
    { id: 19, name: "Fitbit Charge 6", category: "smartwatches", price: 159, description: "Fitness tracker with built-in GPS", brand: "Fitbit", rating: 4.5, reviews: 3214, features: ["Built-in GPS", "7-day Battery"] },
    { id: 20, name: "Amazfit GTR 4", category: "smartwatches", price: 199, description: "Affordable with premium features", brand: "Amazfit", rating: 4.4, reviews: 1923, features: ["14-day Battery", "150+ Sports"] }
  ];

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const HF_TOKEN = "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";
      const productList = allProducts
        .map((p) => `${p.id}. ${p.name} ($${p.price}) - ${p.category}`)
        .join("\n");

      const response = await fetch(
        "https://api-inference.huggingface.co/models/mistralai/Mixtral-8x7B-Instruct-v0.1",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${HF_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: `Based on: "${query}"\n\nProducts:\n${productList}\n\nReturn only JSON array of IDs`,
            parameters: { max_new_tokens: 50, temperature: 0.1 },
          }),
        }
      );

      const result = await response.json();
      const text = result[0]?.generated_text || "";
      const match = text.match(/\[[\d,\s]+\]/);

      if (match) {
        const ids = JSON.parse(match[0]);
        setProducts(allProducts.filter((p) => ids.includes(p.id)));
      } else fallbackSearch();
    } catch {
      fallbackSearch();
    } finally {
      setLoading(false);
    }
  };

  const fallbackSearch = () => {
    const keywords = query.toLowerCase().split(" ");
    const filtered = allProducts.filter((p) =>
      `${p.name} ${p.category} ${p.brand} ${p.description}`
        .toLowerCase()
        .includes(keywords[0])
    );
    setProducts(filtered.slice(0, 6));
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setProducts(
      category === "all"
        ? allProducts
        : allProducts.filter((p) => p.category === category)
    );
  };

  const getIcon = (category) => {
    const map = {
      smartphones: Smartphone,
      laptops: Laptop,
      headphones: Headphones,
      smartwatches: Watch,
    };
    const Icon = map[category] || Package;
    return <Icon size={36} color="#2563EB" />;
  };

  // Professional styles
  const styles = {
    container: { fontFamily: "Arial, sans-serif", background: "#f5f6f8", minHeight: "100vh" },
    header: {
      background: "#fff",
      padding: "30px 40px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
      textAlign: "center",
    },
    headerTitle: { margin: 0, fontSize: "28px", color: "#111" },
    headerSubtitle: { marginTop: "6px", color: "#555" },
    searchSection: { display: "flex", justifyContent: "center", padding: "20px", gap: "10px" },
    searchInput: { width: "400px", padding: "12px 16px", borderRadius: "25px", border: "1px solid #ccc", fontSize: "16px" },
    searchButton: { padding: "12px 20px", borderRadius: "25px", border: "none", background: "#2563EB", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
    categories: { display: "flex", justifyContent: "center", gap: "12px", margin: "15px 0" },
    categoryBtn: (active) => ({
      padding: "8px 16px",
      borderRadius: "20px",
      border: "none",
      cursor: "pointer",
      background: active ? "#2563EB" : "#eee",
      color: active ? "#fff" : "#333",
      fontWeight: active ? "600" : "500",
      transition: "all 0.2s",
    }),
    productsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px 40px" },
    card: { background: "#fff", borderRadius: "12px", padding: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", gap: "12px", transition: "transform 0.2s", cursor: "pointer" },
    cardHover: { transform: "translateY(-4px)" },
    cardIcon: { display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "10px" },
    brand: { color: "#2563EB", fontSize: "12px", fontWeight: "600" },
    desc: { fontSize: "14px", color: "#555" },
    rating: { display: "flex", alignItems: "center", gap: "6px", color: "#111", fontWeight: "500" },
    footer: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" },
    price: { fontSize: "20px", fontWeight: "700", color: "#111" },
    cartBtn: { background: "#2563EB", color: "#fff", border: "none", padding: "8px 14px", borderRadius: "6px", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" },
    empty: { textAlign: "center", color: "#888", marginTop: "40px" },
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Product Recommendation System</h1>
        <p style={styles.headerSubtitle}>Find the perfect product for you</p>
      </header>

      <section style={styles.searchSection}>
        <input
          style={styles.searchInput}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products..."
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button style={styles.searchButton} onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : <><Search size={18} /> Search</>}
        </button>
      </section>

      <nav style={styles.categories}>
        {["all", "smartphones", "laptops", "headphones", "smartwatches"].map((cat) => (
          <button
            key={cat}
            style={styles.categoryBtn(activeCategory === cat)}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </nav>

      <main style={styles.productsGrid}>
        {products.length === 0 && !loading && (
          <div style={styles.empty}>
            <Search size={48} />
            <p>Start your search for products</p>
          </div>
        )}

        {products.map((p) => (
          <div
            key={p.id}
            style={styles.card}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
          >
            <div style={styles.cardIcon}>{getIcon(p.category)}</div>
            <p style={styles.brand}>{p.brand}</p>
            <h3>{p.name}</h3>
            <p style={styles.desc}>{p.description}</p>
            <div style={styles.rating}>
              <Star size={16} color="#FBBF24" />
              <span>{p.rating}</span>
              <small>({p.reviews})</small>
            </div>
            <div style={styles.footer}>
              <span style={styles.price}>${p.price}</span>
              <button style={styles.cartBtn}>
                <ShoppingCart size={16} /> Add
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default ProductRecommendationSystem;
