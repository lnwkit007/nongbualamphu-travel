import { ref } from "vue";

export const useNavbarHidden = () => {
    const isNavbarHidden = ref<boolean>(false);

    const handleScroll = (): void => {
        const threshold = window.innerHeight * 0.3;
        const currenScrollY = window.scrollY;

        if (currenScrollY > threshold) {
            isNavbarHidden.value = true;
        } else {
            isNavbarHidden.value = false;
        }
    };

    return { isNavbarHidden, handleScroll };
}

