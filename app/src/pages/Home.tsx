// Import Link component for client-side routing (no page reloads)
import { Link } from 'react-router-dom';

// Import icon components from lucide-react icon library
import {
  ArrowRight,
  Star,
  Download,
  Music,
  Trophy,
  Cpu,
  Palette,
  Drama,
  UtensilsCrossed,
  Ticket,
  Shield,
  Zap,
  Headphones
} from 'lucide-react';

// Import Navbar UI component
import Navbar from '@/components/Navbar';

// Import Footer UI component
import Footer from '@/components/Footer';

// Import reusable Button component
import { Button } from '@/components/ui/button';

// Export default Home component
export default function Home() {

  // JSX returned by this component
  return (

    // Main wrapper div that spans the full screen height
    // bg-dark-bg → background color
    // text-white → default text color
    <div className="min-h-screen bg-dark-bg text-white">

      {/* Render top navigation bar */}
      <Navbar />

      {/* Main content section */}
      <main>

        {/* ---------------- HERO SECTION ---------------- */}
        <section
          // Padding and layout styling
          className="relative py-32 px-4 sm:px-6 lg:px-8 text-center bg-cover bg-center border-b border-white/10"

          // Inline style for gradient overlay + background image
          style={{
            backgroundImage:
              'linear-gradient(to bottom, rgba(17, 24, 39, 0.7), rgba(17, 24, 39, 1)), url(/hero-bg.jpg)'
          }}
        >

          {/* Content container */}
          <div className="max-w-7xl mx-auto relative z-10">

            {/* Badge above heading */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-8 backdrop-blur-sm border border-white/10">

              {/* Small glowing dot */}
              <span className="w-2 h-2 rounded-full bg-cyan-400" />

              {/* Badge text */}
              <span className="text-sm text-gray-300">
                Bangladesh's #1 Event Platform
              </span>

            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg">
              Experience the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 drop-shadow-none">
                Best Events
              </span>
            </h1>

            {/* Description paragraph */}
            <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto drop-shadow-md">
              Discover and book tickets for the hottest concerts, sports matches,
              tech conferences, and cultural events happening near you.
            </p>

            {/* Call-to-action button */}
            <div className="flex justify-center gap-4">
              <Link to="/login">

                {/* Gradient styled button */}
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-full px-8 py-6 text-lg font-semibold hover:brightness-110 shadow-lg shadow-purple-500/25"
                >
                  Explore Events
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

              </Link>
            </div>

          </div>
        </section>

        {/* ---------------- CATEGORY SECTION ---------------- */}
        <section className="py-16 bg-white/5">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section title */}
            <h2 className="text-3xl font-bold mb-8 text-center">
              Browse by Category
            </h2>

            {/* Responsive grid layout */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

              {/* Array of categories mapped dynamically */}
              {[
                { name: 'Concerts', icon: Music },
                { name: 'Sports', icon: Trophy },
                { name: 'Tech', icon: Cpu },
                { name: 'Cultural', icon: Palette },
                { name: 'Theater', icon: Drama },
                { name: 'Food', icon: UtensilsCrossed },
              ].map((cat) => (

                // Wrap each category inside a Link
                <Link to="/login" key={cat.name}>

                  {/* Card container */}
                  <div className="p-6 rounded-2xl bg-dark-bg border border-white/10 text-center hover:bg-white/10 transition-colors cursor-pointer">

                    {/* Dynamically rendered icon */}
                    <cat.icon className="w-8 h-8 mx-auto mb-3 text-cyan-400" />

                    {/* Category name */}
                    <h3 className="font-semibold">{cat.name}</h3>

                  </div>

                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- FEATURES SECTION ---------------- */}
        <section className="py-16">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section title */}
            <h2 className="text-3xl font-bold mb-12 text-center">
              Why Choose Us
            </h2>

            {/* 4-column grid */}
            <div className="grid md:grid-cols-4 gap-8">

              {/* Features array */}
              {[
                { title: 'Easy Booking', icon: Ticket, desc: 'Book tickets in seconds.' },
                { title: 'Secure Payments', icon: Shield, desc: 'Your transactions are protected.' },
                { title: 'Instant Delivery', icon: Zap, desc: 'Get tickets instantly.' },
                { title: '24/7 Support', icon: Headphones, desc: 'Always ready to help.' },
              ].map((feat) => (

                // Feature card
                <div key={feat.title} className="text-center">

                  {/* Icon */}
                  <feat.icon className="w-10 h-10 mx-auto mb-4 text-purple-500" />

                  {/* Feature title */}
                  <h3 className="text-xl font-semibold mb-2">
                    {feat.title}
                  </h3>

                  {/* Feature description */}
                  <p className="text-gray-400 text-sm">
                    {feat.desc}
                  </p>

                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- CTA SECTION ---------------- */}
        <section className="py-20 bg-gradient-to-br from-purple-900/50 to-cyan-900/50">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

            {/* Small badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Join 500,000+ Happy Users</span>
            </div>

            {/* CTA heading */}
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Our App is{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                Coming Soon
              </span>
              !
            </h2>

            {/* CTA description */}
            <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">
              We are working hard to bring the TICIKIFY experience to your mobile devices.
              Stay tuned for exclusive deals and personalized recommendations.
            </p>

            {/* Store buttons (disabled) */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">

              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white/70 cursor-not-allowed bg-black/20 hover:bg-black/20 hover:text-white/70"
              >
                <Download className="mr-2 w-5 h-5" />
                Coming Soon on App Store
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white/70 cursor-not-allowed bg-black/20 hover:bg-black/20 hover:text-white/70"
              >
                <Download className="mr-2 w-5 h-5" />
                Coming Soon on Google Play
              </Button>

            </div>
          </div>
        </section>

      </main>

      {/* Footer component */}
      <Footer />

    </div>
  );
}