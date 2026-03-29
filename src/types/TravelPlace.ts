export interface TravelPlace {
    id: string;
    name: string;
    description: string;
    images: string[];
    category: {
        label: string;
        icon_url: string;
    };
    location: {
        address: string;
        district: string;
        google_maps_url: string;
    };
    opening_hours?: {
        display_text: string;
    };
};