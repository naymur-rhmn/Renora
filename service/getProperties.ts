// type FetchPropertiesParams = {
//     filters: PropertyFilters;
//     page: number;
//     limit: number;
// };

// export async function getProperties({
//     filters,
//     page,
//     limit,
// }: FetchPropertiesParams) {
//     const params = new URLSearchParams();

//     if (filters.searchTerm) {
//         params.set("searchTerm", filters.searchTerm);
//     }

//     if (filters.category && filters.category !== "all") {
//         params.set("category", filters.category);
//     }

//     if (filters.minRent) {
//         params.set("minRent", filters.minRent);
//     }

//     if (filters.maxRent) {
//         params.set("maxRent", filters.maxRent);
//     }

//     if (filters.city && filters.city !== "all") {
//         params.set("city", filters.city);
//     }

//     if (filters.division && filters.division !== "all") {
//         params.set("division", filters.division);
//     }

//     params.set("sortBy", filters.sortBy);
//     params.set("sortOrder", filters.sortOrder);

//     params.set("page", String(page));
//     params.set("limit", String(limit));

//     const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/properties?${params.toString()}`,
//     );

//     if (!response.ok) {
//         throw new Error("Failed to fetch properties");
//     }

//     return response.json();
// }
