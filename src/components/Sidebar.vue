<script setup lang="ts">
import { watch } from "vue";
import { RouterLink } from "vue-router";

// import Store
import { useOpenSidebarStore } from "../store/openSidebarStore";
const SidebarStore = useOpenSidebarStore();

const hiddenSidebar = () => {
  SidebarStore.SwitchSidebar();
};

watch(
  () => SidebarStore.isOpenSidebar,
  (isOpen) => {
    if (isOpen) {
      document.body.classList.add("overflow-y-hidden");
    } else {
      document.body.classList.remove("overflow-y-hidden");
    }
  },
);
</script>

<template>
  <aside
    :class="[
      'fixed top-0 z-2001 h-screen w-full bg-white md:hidden',
      'transition-transform duration-300 ease-in-out',
      SidebarStore.isOpenSidebar ? 'translate-x-0' : 'translate-x-full',
    ]"
  >
    <div
      class="flex justify-between border-b border-[#e5e7eb] ps-4 sm:ps-8 sm:pe-6"
    >
      <img
        src="/img/logo-nongbualamphu.png"
        alt="logo nongbualamphu"
        class="w-15"
      />

      <button class="flex items-center px-4 py-3" @click="hiddenSidebar">
        <i class="pi pi-times pt-0.5 text-2xl text-slate-800"></i>
      </button>
    </div>

    <div>
      <!-- <RouterLink
        to="/"
        class="block border-b border-[#e5e7eb] px-4 py-5 sm:px-8"
      >
        <p class="text-base text-[#072b49]">หน้าหลัก</p>
      </RouterLink> -->
      <RouterLink
        to="/"
        class="block border-b border-[#e5e7eb] px-4 py-5 sm:px-8"
      >
        <p class="text-base text-[#072b49]">สถานที่เที่ยวหนองบัวลำภู</p>
      </RouterLink>
      <!-- <RouterLink
        to="/"
        class="block border-b border-[#e5e7eb] px-4 py-5 sm:px-8"
      >
        <p class="text-base text-[#072b49]">ข่าวสาร</p>
      </RouterLink> -->
    </div>
  </aside>
</template>
