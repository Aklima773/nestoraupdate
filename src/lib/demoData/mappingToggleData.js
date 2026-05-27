import HospitalIcon from "../../../public/assets/icons/findebyneighborhoods/HospitalIcon";
import RestaurentIcon from "../../../public/assets/icons/findebyneighborhoods/RestaurentIcon";
import SchoolIcon from "../../../public/assets/icons/findebyneighborhoods/SchoolIcon";
import Shopping from "../../../public/assets/icons/findebyneighborhoods/Shopping";
import TransitIcon from "../../../public/assets/icons/findebyneighborhoods/TransitIcon";
import brooklyntech from "../../../public/assets/findneighborhoods/brooklynTech.jpg";
import heighschool from "../../../public/assets/findneighborhoods/heighschool.jpg";

export const mappingToggleData = [
    {
        id: 1,
        name: "Schools",
        icon: SchoolIcon,
        options: [
            { id: 1, title: "Brooklyn Technical High School", des: "Specialized high school, Fort Greene", img: brooklyntech, lat: 40.6888, lng: -73.9765 },
            { id: 2, title: "New Utrecht High School", des: "Large public high school, Bensonhurst", img: heighschool, lat: 40.6151, lng: -73.9983 },
            { id: 3, title: "Bishop Loughlin Memorial", des: "Private Catholic school, Fort Greene", img: heighschool, lat: 40.6865, lng: -73.9634 },
            { id: 4, title: "Brooklyn College", des: "Public university, Midwood", img: brooklyntech, lat: 40.6314, lng: -73.9544 },
            { id: 5, title: "Packer Collegiate Institute", des: "Independent school, Brooklyn Heights", img: heighschool, lat: 40.6925, lng: -73.9926 },
            { id: 6, title: "Midwood High School", des: "Highly ranked public school", img: brooklyntech, lat: 40.6328, lng: -73.9575 },
            { id: 7, title: "Saint Ann's School", des: "Arts-focused private school", img: heighschool, lat: 40.6953, lng: -73.9915 },
            { id: 8, title: "Poly Prep Country Day", des: "Private school in Dyker Heights", img: brooklyntech, lat: 40.6166, lng: -74.0264 },
            { id: 9, title: "Edward R. Murrow High", des: "Acclaimed public school, Midwood", img: heighschool, lat: 40.6198, lng: -73.9602 }
        ]
    },
    {
        id: 2,
        name: "Hospitals & Clinics",
        icon: HospitalIcon,
        options: [
            { id: 1, title: "The Brooklyn Hospital Center", des: "Teaching hospital, Fort Greene", img: brooklyntech, lat: 40.6903, lng: -73.9774 },
            { id: 2, title: "Maimonides Medical Center", des: "Tertiary care, Borough Park", img: heighschool, lat: 40.6369, lng: -73.9939 },
            { id: 3, title: "NYU Langone Hospital", des: "Academic center, Sunset Park", img: heighschool, lat: 40.6439, lng: -74.0189 },
            { id: 4, title: "Mount Sinai Brooklyn", des: "Community hospital, Midwood", img: brooklyntech, lat: 40.6124, lng: -73.9446 },
            { id: 5, title: "Woodhull Medical Center", des: "Public hospital, Bedford-Stuyvesant", img: heighschool, lat: 40.7005, lng: -73.9416 },
            { id: 6, title: "Kings County Hospital", des: "Level 1 Trauma center", img: brooklyntech, lat: 40.6565, lng: -73.9448 },
            { id: 7, title: "Wyckoff Heights Medical", des: "Serving Bushwick and Ridgewood", img: heighschool, lat: 40.7045, lng: -73.9174 },
            { id: 8, title: "Interfaith Medical Center", des: "Community health, Crown Heights", img: brooklyntech, lat: 40.6789, lng: -73.9304 },
            { id: 9, title: "CityMD Urgent Care", des: "Rapid medical care, Brooklyn Heights", img: heighschool, lat: 40.6941, lng: -73.9919 }
        ]
    },
    {
        id: 3,
        name: "Shopping & Malls",
        icon: Shopping,
        options: [
            { id: 1, title: "Atlantic Terminal Mall", des: "Shopping near Barclays Center", img: brooklyntech, lat: 40.6845, lng: -73.9772 },
            { id: 2, title: "City Point BKLYN", des: "Downtown shopping hub", img: heighschool, lat: 40.6917, lng: -73.9831 },
            { id: 3, title: "Kings Plaza", des: "Large indoor mall, Mill Basin", img: heighschool, lat: 40.6105, lng: -73.9205 },
            { id: 4, title: "Gateway Center", des: "Outdoor shopping plaza", img: brooklyntech, lat: 40.6515, lng: -73.8682 },
            { id: 5, title: "Industry City", des: "Artisan shopping and food", img: heighschool, lat: 40.6521, lng: -74.0051 },
            { id: 6, title: "Fulton Mall", des: "Busy pedestrian shopping street", img: brooklyntech, lat: 40.6910, lng: -73.9845 },
            { id: 7, title: "Brooklyn Navy Yard", des: "Creative and retail spaces", img: heighschool, lat: 40.7020, lng: -73.9730 },
            { id: 8, title: "Whole Foods Market", des: "Premium groceries, Gowanus", img: brooklyntech, lat: 40.6756, lng: -73.9904 },
            { id: 9, title: "Target Brooklyn", des: "Large department store", img: heighschool, lat: 40.6833, lng: -73.9778 }
        ]
    },
    {
        id: 4,
        name: "Restaurants & Cafés",
        icon: RestaurentIcon,
        options: [
            { id: 1, title: "Junior's Restaurant", des: "Landmark cheesecake spot", img: brooklyntech, lat: 40.6914, lng: -73.9829 },
            { id: 2, title: "Peter Luger Steak House", des: "Iconic steakhouse, Williamsburg", img: heighschool, lat: 40.7101, lng: -73.9634 },
            { id: 3, title: "Grimaldi's Pizzeria", des: "Famous coal-oven pizza", img: heighschool, lat: 40.7026, lng: -73.9935 },
            { id: 4, title: "Devoción Coffee", des: "Fresh Colombian coffee roasters", img: brooklyntech, lat: 40.7153, lng: -73.9613 },
            { id: 5, title: "L'Industrie Pizzeria", des: "Top-rated slice shop", img: heighschool, lat: 40.7116, lng: -73.9578 },
            { id: 6, title: "Smorgasburg", des: "Outdoor food market", img: brooklyntech, lat: 40.7208, lng: -73.9620 },
            { id: 7, title: "Five Leaves", des: "Hip Australian-style bistro", img: heighschool, lat: 40.7236, lng: -73.9515 },
            { id: 8, title: "Roberta's Pizza", des: "Famed wood-fired pies, Bushwick", img: brooklyntech, lat: 40.7051, lng: -73.9335 },
            { id: 9, title: "Sey Coffee", des: "Minimalist third-wave café", img: heighschool, lat: 40.7053, lng: -73.9301 }
        ]
    },
    {
        id: 5,
        name: "Transit & Metro",
        icon: TransitIcon,
        options: [
            { id: 1, title: "Atlantic Ave Station", des: "LIRR & Subway Hub", img: brooklyntech, lat: 40.6835, lng: -73.9788 },
            { id: 2, title: "Jay St - MetroTech", des: "Downtown transit center", img: heighschool, lat: 40.6922, lng: -73.9859 },
            { id: 3, title: "Coney Island Terminal", des: "Southern end-of-line station", img: heighschool, lat: 40.5774, lng: -73.9814 },
            { id: 4, title: "Broadway Junction", des: "Major transfer point", img: brooklyntech, lat: 40.6784, lng: -73.9037 },
            { id: 5, title: "Brooklyn Bridge-City Hall", des: "Gateway to Manhattan", img: heighschool, lat: 40.7130, lng: -74.0035 },
            { id: 6, title: "Utica Ave Station", des: "Busy A/C line station", img: brooklyntech, lat: 40.6794, lng: -73.9307 },
            { id: 7, title: "NYC Ferry - DUMBO", des: "Waterfront commute", img: heighschool, lat: 40.7031, lng: -73.9945 },
            { id: 8, title: "DeKalb Ave Station", des: "B/Q/R transit hub", img: brooklyntech, lat: 40.6898, lng: -73.9811 }
        ]
    },
    {
        id: 6,
        name: "Parks & Recreation",
        icon: TransitIcon,
        options: [
            { id: 1, title: "Prospect Park", des: "Brooklyn's flagship park", img: brooklyntech, lat: 40.6602, lng: -73.9690 },
            { id: 2, title: "Brooklyn Bridge Park", des: "Scenic waterfront views", img: heighschool, lat: 40.7023, lng: -73.9965 },
            { id: 3, title: "McCarren Park", des: "Hip park in Williamsburg", img: heighschool, lat: 40.7214, lng: -73.9507 },
            { id: 4, title: "Fort Greene Park", des: "Historic neighborhood park", img: brooklyntech, lat: 40.6912, lng: -73.9748 },
            { id: 5, title: "Marine Park", des: "Massive nature preserve", img: heighschool, lat: 40.6074, lng: -73.9284 },
            { id: 6, title: "Shirley Chisholm Park", des: "Waterfront state park", img: brooklyntech, lat: 40.6401, lng: -73.8631 },
            { id: 7, title: "Brooklyn Botanic Garden", des: "World-class botanical collection", img: heighschool, lat: 40.6675, lng: -73.9627 },
            { id: 8, title: "Coney Island Boardwalk", des: "Iconic beach & amusement", img: brooklyntech, lat: 40.5739, lng: -73.9822 }
        ]
    },
       {
        id: 7,
        name: "Business & Offices",
        icon: TransitIcon,
        options: [
            { id: 1, title: "Prospect Park", des: "Brooklyn's flagship park", img: brooklyntech, lat: 40.6602, lng: -73.9690 },
            { id: 2, title: "Brooklyn Bridge Park", des: "Scenic waterfront views", img: heighschool, lat: 40.7023, lng: -73.9965 },
            { id: 3, title: "McCarren Park", des: "Hip park in Williamsburg", img: heighschool, lat: 40.7214, lng: -73.9507 },
            { id: 4, title: "Fort Greene Park", des: "Historic neighborhood park", img: brooklyntech, lat: 40.6912, lng: -73.9748 },
            { id: 5, title: "Marine Park", des: "Massive nature preserve", img: heighschool, lat: 40.6074, lng: -73.9284 },
            { id: 6, title: "Shirley Chisholm Park", des: "Waterfront state park", img: brooklyntech, lat: 40.6401, lng: -73.8631 },
            { id: 7, title: "Brooklyn Botanic Garden", des: "World-class botanical collection", img: heighschool, lat: 40.6675, lng: -73.9627 },
            { id: 8, title: "Coney Island Boardwalk", des: "Iconic beach & amusement", img: brooklyntech, lat: 40.5739, lng: -73.9822 }
        ]
    }
];