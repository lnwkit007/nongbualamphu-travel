<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";

// import composable
import { useNavbarHidden } from "../composable/useNavbarHidden";
const { isNavbarHidden, handleScroll } = useNavbarHidden();

// import store
import { useOpenSidebarStore } from "../store/openSidebarStore";
const SidebarStore = useOpenSidebarStore();

const openSidebar = () => {
  SidebarStore.SwitchSidebar();
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <nav
    :class="[
      'fixed z-2000 w-full border-b border-[#e5e7eb] bg-white',
      'transition-transform duration-300 ease-in-out',
      isNavbarHidden ? '-translate-y-full' : 'translate-y-0',
    ]"
  >
    <div
      class="mx-auto flex w-full items-center justify-between px-4 sm:px-8 lg:w-5xl xl:px-0"
    >
      <RouterLink to="/">
        <img
          src="/img/logo-nongbualamphu.png"
          alt="logo nongbualamphu"
          class="w-15 sm:w-17 md:w-21.25"
        />
      </RouterLink>

      <ul class="hidden gap-5 md:flex lg:gap-10">
        <!-- <li>
          <RouterLink
            to="/"
            class="text-base hover:border-b"
            active-class="border-b"
          >
            หน้าหลัก
          </RouterLink>
        </li> -->
        <li>
          <RouterLink
            to="/"
            class="text-base hover:border-b"
            active-class="border-b"
          >
            สถานที่เที่ยวหนองบัวลำภู
          </RouterLink>
        </li>
        <!-- <li>
          <RouterLink
            to="/news"
            class="text-base hover:border-b"
            active-class="border-b"
          >
            ข่าวสาร
          </RouterLink>
        </li> -->
      </ul>

      <button class="block md:hidden" @click="openSidebar">
        <i class="pi pi-bars pt-0.5 text-2xl text-slate-800"></i>
      </button>
    </div>
  </nav>
</template>
