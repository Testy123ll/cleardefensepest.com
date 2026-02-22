import { Shield, Award, Leaf, Clock, Bug, TreeDeciduous, Rat, Droplets, Home, Zap } from "lucide-react";
import defaultHeroImage from "@/assets/hero-backyard.jpg";

export const siteConfig = {
  // 1. Core Business Data
  company: {
    name: "ClearDefense Pest Control",
    shortName: "ClearDefense", // Used in logo text if no image
    logoUrl: "", // e.g., "/logo.png" (Leave empty to use text logo)
    phone: "(737) 284-2284",
    email: "service@cleardefensepest.com",
    address: "8906 Wall St Suite 407",
    city: "Austin",
    state: "TX",
    zip: "78754",
    serviceAreas: "Austin, Round Rock, Cedar Park, Pflugerville, Georgetown, Leander, Hutto, and surrounding communities",
    social: {
      facebook: "https://www.facebook.com/106015688778503",
      instagram: "https://www.instagram.com/cleardefensepestcontrol",
      twitter: "https://twitter.com/ClearDefensePC",
    }
  },

  // 2. Brand Identity (CSS Colors for Tailwind)
  // These values can be injected into the root layout to dynamically theme the website
  theme: {
    primary: "152 45% 22%", // Tailwind HSL
    primaryForeground: "40 30% 97%",
    accent: "38 80% 55%",
    accentForeground: "150 30% 10%",
  },

  // 3. Social Proof & Reviews
  reviews: {
    averageRating: 5.0,
    totalReviews: 1598,
    testimonials: [
      {
        name: "Sarah M.",
        text: "ClearDefense completely transformed our backyard experience. No more mosquitoes, and they were so careful around our kids and dog. Absolutely worth every penny!",
        rating: 5,
        date: "2 weeks ago",
      },
      {
        name: "James T.",
        text: "Found termite damage and they were at our house the same day. Professional, thorough, and their guarantee gave us total peace of mind.",
        rating: 5,
        date: "1 month ago",
      },
      {
        name: "Maria L.",
        text: "We've tried three other companies. ClearDefense is the only one that actually solved our ant problem permanently. The team is so friendly too!",
        rating: 5,
        date: "3 weeks ago",
      },
      {
        name: "David K.",
        text: "Locally owned and it shows—they treat you like a neighbor, not a number. Best pest control service in Austin, hands down.",
        rating: 5,
        date: "1 week ago",
      },
    ]
  },

  // 4. Local Faces (The Team)
  team: [
    { name: "Mike Rodriguez", role: "Owner & Lead Technician", years: "15 years experience", initial: "M" },
    { name: "Ashley Chen", role: "Customer Success", years: "8 years experience", initial: "A" },
    { name: "Carlos Jimenez", role: "Termite Specialist", years: "12 years experience", initial: "C" },
    { name: "Lisa Park", role: "Wildlife & Rodent Expert", years: "10 years experience", initial: "L" },
  ],

  // 5. Specific Service Offerings
  services: [
    { id: "general", icon: Bug, title: "General Pest Control", desc: "Ants, roaches, spiders, and more—gone for good.", formLabel: "Ants, Roaches, Spiders" },
    { id: "termites", icon: TreeDeciduous, title: "Termite Protection", desc: "Advanced barrier treatments to save your biggest investment.", formLabel: "Termite Inspection" },
    { id: "mosquitoes", icon: Droplets, title: "Mosquito Control", desc: "Reclaim your backyard with seasonal treatment plans.", formLabel: "Mosquito Treatment" },
    { id: "rodents", icon: Rat, title: "Rodent Exclusion", desc: "Humane removal and permanent entry-point sealing.", formLabel: "Rodent/Wildlife" },
    { id: "exclusion", icon: Home, title: "Home Sealing", desc: "Comprehensive exclusion to stop pests before they start.", formLabel: "Home Sealing" },
    { id: "emergency", icon: Zap, title: "Emergency Service", desc: "Same-day response for urgent pest situations.", formLabel: "Other / Emergency" },
  ],

  // Trust Badges
  trustBadges: [
    { icon: Shield, title: "Happiness Promise", desc: "If bugs return between visits, we re-treat for free. Still unhappy? Full refund." },
    { icon: Award, title: "Licensed & Insured", desc: "Fully certified Texas pest control professionals." },
    { icon: Leaf, title: "Eco-Friendly Solutions", desc: "Safe for kids, pets, and your garden." },
    { icon: Clock, title: "Same-Day Service", desc: "Emergency? We'll be there today." },
  ],

  // 6. Custom Media
  media: {
    heroImage: defaultHeroImage
  }
};
