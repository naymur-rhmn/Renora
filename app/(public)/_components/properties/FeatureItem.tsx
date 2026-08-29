import React from "react";

export default function FeatureItem({
    Icon,
    feat,
}: {
    Icon: React.ElementType;
    feat: any;
}) {
    return (
        <div className="flex items-center gap-4">
            <Icon size={24} />
            <p className="text-sm font-medium">{feat}</p>
        </div>
    );
}
