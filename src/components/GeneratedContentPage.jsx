 import React, { useEffect } from 'react';

// Yeh naya page component hai
const GeneratedContentPage = () => {

  // Yeh code page ke load hotay hi browser tab ka title set kar dega
  useEffect(() => {
    document.title = "Klaviyo Webinar";

    // Jab user is page se chala jayega to title wapis default ho jayega (optional)
    return () => {
      document.title = "Your Website Name"; // Yahan apni website ka asal naam likh dein
    };
  }, []); // [] ka matlab hai ke yeh code sirf ek baar chalega

  return (
    // Page ka content yahan se shuru hota hai
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Page ki Heading */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Klaviyo Webinar: The Power of UGC
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Join us on July 24th to unlock the secrets of User-Generated Content.
          </p>
        </header>

        {/* Page ka Main Content */}
        <main className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            About the Webinar
          </h2>
          <p className="text-gray-700 mb-6">
            In this exclusive session, we will dive deep into the world of User-Generated Content (UGC) and explore how it can be a game-changer for your brand. Learn from industry experts how to encourage, curate, and leverage UGC to build authentic connections with your audience and drive massive growth.
          </p>

          <img 
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=500&q=80" 
            alt="Webinar on User-Generated Content" 
            className="w-full h-auto rounded-md mb-6"
          />

          <h3 className="text-xl font-bold text-gray-800 mb-3">
            What you will learn:
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>What User-Generated Content is and why it's crucial in 2025.</li>
            <li>Strategies to encourage your customers to create content for you.</li>
            <li>How to effectively use UGC in your marketing campaigns on platforms like Klaviyo.</li>
            <li>Legal aspects and best practices for using customer content.</li>
            <li>Live Q&A session with our marketing gurus.</li>
          </ul>

          <div className="text-center mt-8">
            <a 
              href="#register" // Yahan registration form ka link daal sakte hain
              className="bg-yellow-400 text-black font-bold px-8 py-3 rounded-md hover:bg-yellow-500 transition-transform transform hover:scale-105 inline-block"
            >
              Register Now
            </a>
          </div>
        </main>

      </div>
    </div>
  );
};

export default GeneratedContentPage;