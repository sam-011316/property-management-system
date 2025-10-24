// src/types/index.ts
export interface Property {
    id: string;
    title: string;
    address: string;
    rent: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    images: string[];
    ownerId: string;
    tenantId?: string;
    status: "available" | "rented" | "maintenance";
    createdAt: Date;
  }