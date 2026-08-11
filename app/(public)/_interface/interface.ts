import { Category } from "../_types/types";

export type Role = "TENANT" | "LANDLORD" | "ADMIN";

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

// Supporting Enums from your Prisma schema
export type PropertyStatus = "AVAILABLE" | "RENTED" | "MAINTENANCE"; // Add your actual enum values
export type RentalType = "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY";

// Base Property Interface matching the database columns
export type IProperty = {
    id: string;
    landlordId: string;
    categoryId: string;

    title: string;
    description: string;

    rent: number;
    bedrooms?: number | null;
    bathrooms?: number | null;
    area?: number | null;

    gMapLocation?: string | null;

    address: string;
    city: string;
    division: string;
    country: string;

    status: PropertyStatus;
    rentalType: RentalType;
    availableRentalPeriodMonth?: number | null;

    isDeleted: boolean;
    deletedAt?: string | null;

    createdAt: string;
    updatedAt: string;
};

// Extended Interface including Relations for API responses
export interface IPropertyWithRelations extends IProperty {
    landlord: IUser;
    category: Category;
    rentalRequest: IRentalRequest[]; // Replace with your RentalRequest interface
    reviews: IReview[]; // Replace with your Review interface
}

export type IReview = {
    id: string;

    propertyId: string;
    tenantId: string;

    rating: number;
    comment: string | null;

    createdAt: string;
    updatedAt: string;
};

export type RentalStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";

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
