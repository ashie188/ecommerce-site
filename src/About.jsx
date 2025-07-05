import react from "react";
import Header from "./Header";
import Footer from "./Footer";

function About(props) {
  return (
    <div>
      <Header user={props.user} />
      <div className="min-h-screen bg-white text-gray-800 px-6 py-16 font-[Lora]">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            About Us
          </h1>
          <p className="text-lg leading-relaxed mb-10 text-gray-600">
            Welcome to{" "}
            <span className="font-semibold text-black">Ecommerce</span> — your
            trusted destination for quality products across fashion,
            electronics, home essentials, and more. Our mission is to deliver a
            seamless and secure shopping experience, making high-quality items
            accessible to everyone, everywhere.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-10">
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">
                🌿 Clean Ingredients
              </h2>
              <p className="text-sm text-gray-600">
                All our products are made from responsibly sourced ingredients,
                with a focus on sustainability and purity.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">
                🎁 Thoughtful Packaging
              </h2>
              <p className="text-sm text-gray-600">
                We design every box to feel like a gift — because self-care
                should feel special, from unboxing to use.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">
                💬 Customer First
              </h2>
              <p className="text-sm text-gray-600">
                We’re here for you. Whether it's a question, concern, or
                compliment — your experience is our priority.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-2 text-gray-900">
              Thank you for choosing us.
            </h3>
            <p className="text-md text-gray-700">
              Your trust means everything. We're constantly working to improve,
              inspire, and scent your life with care.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default About;
