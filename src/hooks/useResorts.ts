import { useState, useEffect } from 'react';
import { resortService } from '../services/api';

interface Room {
  id: string;
  name: string;
  type: string;
  size: string;
  description: string;
  image: string;
  basePrice: number;
  maxAdults: number;
  maxChildren: number;
  features?: string;
  isActive: boolean;
}

interface Dining {
  id: string;
  name: string;
  type: string;
  description: string;
  image: string;
  cuisine?: string;
  isActive: boolean;
}

interface Experience {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  duration?: string;
  price?: number;
  isActive: boolean;
}

interface Resort {
  id: string;
  slug: string;
  name: string;
  location: string;
  country: string;
  region: string;
  category: string;
  description: string;
  image: string;
  amenities?: string;
  gallery?: string;
  sustainabilityFocus?: string;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  taxRate: number;
  isActive: boolean;
  // Hero Section
  heroTagline?: string;
  heroDescription?: string;
  // Experience Cards
  experienceCard1Title?: string;
  experienceCard1Description?: string;
  experienceCard1Image?: string;
  experienceCard1Cta?: string;
  experienceCard2Title?: string;
  experienceCard2Description?: string;
  experienceCard2Image?: string;
  experienceCard2Cta?: string;
  experienceCard3Title?: string;
  experienceCard3Description?: string;
  experienceCard3Image?: string;
  experienceCard3Cta?: string;
  // Feature Sections
  featureSection1Heading?: string;
  featureSection1Text?: string;
  featureSection1Image?: string;
  featureSection1Cta?: string;
  featureSection2Heading?: string;
  featureSection2Text?: string;
  featureSection2Image?: string;
  featureSection2Cta?: string;
  rooms?: Room[];
  dining?: Dining[];
  experiences?: Experience[];
}

interface UseResortsReturn {
  resorts: Resort[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useResorts = (): UseResortsReturn => {
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchResorts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response: any = await resortService.getAll();
      
      if (response.data && response.data.resorts) {
        setResorts(response.data.resorts);
      } else {
        setResorts([]);
      }
    } catch (err: any) {
      console.error('Error fetching resorts:', err);
      setError(err.message || 'Failed to load resorts');
      setResorts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResorts();
  }, []);

  return { resorts, loading, error, refetch: fetchResorts };
};

interface UseResortBySlugReturn {
  resort: Resort | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useResortBySlug = (slug: string): UseResortBySlugReturn => {
  const [resort, setResort] = useState<Resort | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchResort = async () => {
    if (!slug) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response: any = await resortService.getBySlug(slug);
      
      if (response.data && response.data.resort) {
        setResort(response.data.resort);
      } else {
        setResort(null);
      }
    } catch (err: any) {
      console.error('Error fetching resort:', err);
      setError(err.message || 'Failed to load resort');
      setResort(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResort();
  }, [slug]);

  return { resort, loading, error, refetch: fetchResort };
};

export type { Resort, Room, Dining, Experience };
