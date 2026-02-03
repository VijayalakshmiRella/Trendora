import Navbar from "./Navbar";
import Category from "./Category";
import ProductCard from "./ProductCard";
import Footer from "./Footer";
import "./App.css";

const products = [
  { id: 1, name: "Women Dress", price: 999, image: "https://cliosilks.com/cdn/shop/files/Sony1223_1800x1800.jpg?v=1698325741" },
  { id: 2, name: "Men T-Shirt", price: 499, image: "https://assets.myntassets.com/h_200,w_200,c_fill,g_auto/h_1440,q_100,w_1080/v1/assets/images/29936227/2024/6/10/c72fed3b-71b0-4055-8230-16b69193cf481718040226740TheRoadsterLifestyleCoPureCottonHalfSleeveShirts1.jpg" },
  { id: 3, name: "Kids Wear", price: 399, image: "https://cdn.shopify.com/s/files/1/0266/6276/4597/files/floral_ethnic_wear_for_kids_by_utsa.jpg?v=1597833877" }
];

function App() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>New Fashion Collection</h1>
        <p>For Women • Men • Kids</p>
        <button>Shop Now</button>
      </section>

      <Category />

      <h2 className="title">Popular Products</h2>
      <div className="grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <Footer />
    </>
  );
}

export default App;
