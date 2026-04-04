import { createRouter, createWebHistory } from "vue-router";

// import view
import TravelDirectoryView from "../views/TravelDirectoryView.vue";


const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: TravelDirectoryView
        }
    ],
});

export default router;