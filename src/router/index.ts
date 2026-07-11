import { createRouter, createWebHistory } from "vue-router";

// import view
// import HomeView from "../views/HomeView.vue";
import TravelDirectoryView from "../views/TravelDirectoryView.vue";
import LocationInsightView from "../views/LocationInsightView.vue";
// import NewsView from "../views/NewsView.vue";


const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: TravelDirectoryView,
        },
        {
            path: '/travel-directory/:id',
            component: LocationInsightView,
            props: true,
        },
    ],
    // routes: [
    //     {
    //         path: '/',
    //         component: HomeView,
    //     },
    //     {
    //         path: '/travel-directory',
    //         component: TravelDirectoryView,
    //     },
    //     {
    //         path: '/travel-directory/:id',
    //         component: LocationInsightView,
    //         props: true,
    //     },
    //     {
    //         path: '/news',
    //         component: NewsView,
    //     }
    // ],
});

export default router;
