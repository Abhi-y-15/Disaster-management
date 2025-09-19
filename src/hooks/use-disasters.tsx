"use client";

import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from 'react';
import type { Disaster } from '@/lib/types';
import { initialDisasters } from '@/lib/data';
import * as LucideIcons from 'lucide-react';
import { useRouter } from 'next/navigation';

type DisasterContextType = {
  disasters: Disaster[];
  loading: boolean;
  getDisasterBySlug: (slug: string) => Disaster | undefined;
  addDisaster: (disaster: Omit<Disaster, 'slug' | 'Icon'>) => void;
  updateDisaster: (slug: string, disaster: Omit<Disaster, 'slug' | 'Icon'>) => void;
  deleteDisaster: (slug: string) => void;
};

const DisasterContext = createContext<DisasterContextType | undefined>(undefined);

const deserializeDisasters = (disasters: any[]): Disaster[] => {
    return disasters.map(d => ({
        ...d,
        Icon: (LucideIcons as any)[d.iconName] || LucideIcons.AlertTriangle
    }));
};

const serializeDisasters = (disasters: Disaster[]) => {
    return disasters.map(d => ({
        ...d,
        iconName: (d.Icon as any).displayName?.replace("Icon", "") || "AlertTriangle"
    }))
}

export function DisasterProvider({ children }: { children: ReactNode }) {
  const [disasters, setDisasters] = useState<Disaster[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedDisasters = localStorage.getItem('edusafe_disasters');
      if (storedDisasters) {
        setDisasters(deserializeDisasters(JSON.parse(storedDisasters)));
      } else {
        // Initialize with default data if nothing is in storage
        localStorage.setItem('edusafe_disasters', JSON.stringify(serializeDisasters(initialDisasters)));
        setDisasters(initialDisasters);
      }
    } catch (error) {
      console.error("Failed to process disasters from localStorage", error);
      setDisasters(initialDisasters);
    }
    setLoading(false);
  }, []);

  const saveDisasters = (newDisasters: Disaster[]) => {
      setDisasters(newDisasters);
      localStorage.setItem('edusafe_disasters', JSON.stringify(serializeDisasters(newDisasters)));
  }

  const getDisasterBySlug = useCallback((slug: string) => {
    return disasters.find(d => d.slug === slug);
  }, [disasters]);

  const addDisaster = useCallback((disasterData: Omit<Disaster, 'slug' | 'Icon'>) => {
    const slug = disasterData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newDisaster = { 
        ...disasterData, 
        slug, 
        Icon: (LucideIcons as any)[disasterData.iconName] || LucideIcons.AlertTriangle
    };
    const newDisasters = [...disasters, newDisaster];
    saveDisasters(newDisasters);
    router.push('/disasters');
  }, [disasters, router]);

  const updateDisaster = useCallback((slug: string, disasterData: Omit<Disaster, 'slug' | 'Icon'>) => {
    const updatedDisasters = disasters.map(d => 
        d.slug === slug 
        ? { ...disasterData, slug, Icon: (LucideIcons as any)[disasterData.iconName] || LucideIcons.AlertTriangle } 
        : d
    );
    saveDisasters(updatedDisasters);
    router.push(`/disasters/${slug}`);
  }, [disasters, router]);

  const deleteDisaster = useCallback((slug: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this disaster? This action cannot be undone.");
    if (confirmed) {
        const updatedDisasters = disasters.filter(d => d.slug !== slug);
        saveDisasters(updatedDisasters);
        router.push('/disasters');
    }
  }, [disasters, router]);

  return (
    <DisasterContext.Provider value={{ disasters, loading, getDisasterBySlug, addDisaster, updateDisaster, deleteDisaster }}>
      {children}
    </DisasterContext.Provider>
  );
}

export function useDisasters() {
  const context = useContext(DisasterContext);
  if (context === undefined) {
    throw new Error('useDisasters must be used within a DisasterProvider');
  }
  return context;
}
