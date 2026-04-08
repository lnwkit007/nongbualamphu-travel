export interface TravelPlace {
    id: string;
    name: string;
    description: string;
    images: string[];
    category: {
        id:string;
        label: string;
        icon_url: string;
    };
    location: {
        address: string;
        district: string;
        google_maps_url: string;
        Latitude: number;
        Longitude: number;
    };
    opening_hours?: {
        display_text: string;
    };
};