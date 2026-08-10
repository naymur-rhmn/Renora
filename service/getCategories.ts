export const getCategories = async () => {
    const data = await fetch(`${process.env.BACKEND_API_URL}/api/categories`);
    const categories = data.json();
    return categories;
};
