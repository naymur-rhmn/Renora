import { LucideIcon } from "lucide-react";

export type Role = "TENANT" | "LANDLORD" | "ADMIN";
export type RentalStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";

export type UserStatus = "UNBAN" | "BAN";

export interface IUser {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: Role;

    occupation?: string | null;
    age?: number | null;
    profileImage?: string | null;
    country?: string | null;
    state?: string | null;
    stripeCustomerId?: string | null;

    status?: UserStatus | null;

    createdAt: string;
    updatedAt: string;
}

// Base Property Interface matching the database columns

export type FurnishedStatus = "FURNISHED" | "SEMI_FURNISHED" | "UNFURNISHED";
export type PropertyStatus = "AVAILABLE" | "RENTED" | "PENDING" | "UNAVAILABLE";
export type RentalType = "MONTHLY" | "YEARLY";

export interface ICategory {
    id: string;
    name: string;
    icon?: LucideIcon;
    createdAt: string;
}

export interface IPropertyImage {
    id: string;
    url: string;
    publicId: string;
    sortOrder: number;
    propertyId: string;
    createdAt: string;
    deletedAt: string | null;
}

export interface IReview {
    id: string;
    rating: number;
    comment?: string;
    userId?: string;
    createdAt?: string;
}

export interface IProperty {
    id: string;
    landlordId: string;
    categoryId: string;
    title: string;
    description: string;
    rent: string;
    securityDeposit?: string | null;
    bedrooms?: number;
    bathrooms?: number;
    area?: string; // sqrft
    parking?: boolean;
    floor?: number;
    totalFloors?: number;
    gMapLocation?: string;
    latitude?: string | number;
    longitude?: string | number;
    address: string;
    city: string;
    division: string;
    country: string;
    isFeatured?: boolean;
    furnished?: FurnishedStatus;
    status?: PropertyStatus;
    rentalType?: RentalType;
    availableRentalPeriodMonth?: number;
    isDeleted?: boolean;
    deletedAt?: string | null;
    createdAt: string;
    updatedAt: string;
    category?: ICategory;
    reviews?: IReview[];
    images?: IPropertyImage[];
}

export type IRentalRequest = {
    id: string;
    status: RentalStatus;
    message: string;
    askingRentMonth: number;
    moveInDate: string | null;
    propertyId: string;
    tenantId: string;
    createdAt: string;
};
