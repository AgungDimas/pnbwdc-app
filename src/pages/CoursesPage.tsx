import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- DUMMY DATA ---
const categories = ["Popular", "New Releases", "Business", "Travel & Culture", "Grammar Focused"];

const courses = [
  {
    id: 1,
    title: "Conversational French for Beginners",
    instructor: "Prof. Amélie Roche",
    rating: 4.8,
    reviews: "10.4k students",
    price: "$49.99",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&q=80",
    badge: "Bestseller",
    badgeColor: "bg-cyan-100 text-cyan-800"
  },
  {
    id: 2,
    title: "Advanced Business Japanese",
    instructor: "Kenji Tanaka",
    rating: 5.0,
    reviews: "3.1k students",
    price: "$74.99",
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=500&q=80",
    badge: null
  },
  {
    id: 3,
    title: "Spanish for Travelers: Essentials",
    instructor: "Elena Garcia",
    rating: 4.2,
    reviews: "18k students",
    price: "Free",
    image: "https://images.unsplash.com/photo-1539037116277-4db20202d03e?auto=format&fit=crop&w=500&q=80",
    badge: "Free",
    badgeColor: "bg-orange-100 text-orange-800"
  },
  {
    id: 4,
    title: "German B1: Intermediate Mastery",
    instructor: "Dr. Hans Weber",
    rating: 4.6,
    reviews: "6.2k students",
    price: "$59.99",
    image: "https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?auto=format&fit=crop&w=500&q=80",
    badge: null
  },
  {
    id: 5,
    title: "Everyday Korean: Level 1",
    instructor: "Ji-won Kim",
    rating: 4.9,
    reviews: "16.7k students",
    price: "$39.99",
    image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=500&q=80",
    badge: null
  }
];

const CoursesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Popular");

  return (