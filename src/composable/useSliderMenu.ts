    import { ref, type Ref } from "vue";

    // import types
    import type { Category } from "../types/Categories";

    // import data
    import catagoriesData from "../assets/data/categories.json";

    export const useSliderMenu = (scrollContainer: Ref<HTMLElement | null>) => {

        const categories = ref<Category[]>(catagoriesData);

        const activeCategory = ref<string>("all");
        const canScrollLeft = ref<boolean>(false);
        const canScrollRight = ref<boolean>(true);

        const checkScroll = () => {
            if (!scrollContainer.value) return;

            const { scrollLeft, scrollWidth, clientWidth } = scrollContainer.value;

            canScrollLeft.value = scrollLeft > 0;
            canScrollRight.value = Math.ceil(scrollLeft + clientWidth) < scrollWidth;
        };

        const scroll = (direction: "left" | "right") => {
            if (!scrollContainer.value) return;

            const scrollAmount = 255;

            scrollContainer.value.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        };

        return { categories, activeCategory, scrollContainer, canScrollLeft, canScrollRight, checkScroll, scroll };
    }