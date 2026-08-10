type SectionTitle = {
    title: string;
    subtitle?: string;
};
export default function SectionTitle({ title, subtitle }: SectionTitle) {
    return (
        <div className="flex flex-col gap-4 items-center justify-center">
            <h2 className="text-3xl font-semibold">{title}</h2>
            <p className="text-lg">{subtitle}</p>
        </div>
    );
}
