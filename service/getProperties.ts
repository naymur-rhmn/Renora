export const getProperties = async () => {
    const data = await fetch(`${process.env.BACKEND_API_URL}/api/properties`);
    const properties = data.json();

    return properties;
};
