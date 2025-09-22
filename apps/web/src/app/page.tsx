"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Mountain,
  Coffee,
  Award,
  Leaf,
  LucideIcon,
  ArrowLeftIcon,
} from "lucide-react";
import heroImage from "@/assets/nepal-highlands-hero.jpg";
import Link from "next/link";
import { useGetProductsQuery } from "@/store/api";
import { FeaturedCoffee } from "@/components/ui/featuredCoffees";
import React from "react";

const HomePage = () => {
  type Feature = {
    icon: React.ComponentType<any> | any;
    title: string;
    description: string;
  };

  const features: Feature[] = [
    {
      icon: Mountain,
      title: "Highland Grown",
      description:
        "Cultivated at 1100-1600m altitude in Nepal's pristine highlands",
    },
    {
      icon: Leaf,
      title: "Shade Grown",
      description: "Grown under natural canopy for superior flavor development",
    },
    {
      icon: Coffee,
      title: "Hand Picked",
      description: "Only the ripest cherries selected by experienced farmers",
    },
    {
      icon: Award,
      title: "SCA 80+ Score",
      description: "Specialty grade coffee with exceptional cupping scores",
    },
  ];

  const { data: products, isError, isLoading } = useGetProductsQuery();
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-600">
        Failed to load productssss.
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage.src})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-dark/60 via-mountain-green/40 to-transparent" />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <Badge className="mb-6 bg-highland-gold/20 text-highland-gold border-highland-gold/30">
            From Nepal's Pristine Highlands
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Exceptional Coffee
            <br />
            <span className="text-highland-gold">From the Himalayas</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover the pure taste of Nepal's highland coffee, grown at
            altitude, shade-grown, and hand-picked for the perfect cup.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button
                size="lg"
                className="bg-highland-gold text-coffee-dark hover:bg-highland-gold/90 font-semibold px-8 py-3"
              >
                Shop Coffee
                {/* <ArrowRight className="ml-2 h-5 w-5" /> */}
              </Button>
            </Link>
            <Link href="/subscription">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-coffee-dark font-semibold px-8 py-3"
              >
                Start Subscription
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-coffee-dark mb-4">
              Why Our Coffee is Special
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every cup tells the story of Nepal's mountain terroir and
              generations of farming expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-soft hover:shadow-medium transition-shadow"
              >
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 bg-highland-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {feature.icon &&
                      React.createElement(feature.icon, {
                        className: "h-8 w-8 text-highland-gold",
                      })}
                  </div>
                  <h3 className="text-xl font-semibold text-coffee-dark mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Featured Products */}
      <FeaturedCoffee />
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-coffee-dark to-mountain-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Experience Highland Coffee?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of coffee lovers who have discovered the exceptional
            taste of Nepal's highland coffee
          </p>
          <Link href="/subscription">
            <Button
              size="lg"
              className="bg-highland-gold text-coffee-dark hover:bg-highland-gold/90 font-semibold px-8 py-3"
            >
              Start Your Subscription
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
