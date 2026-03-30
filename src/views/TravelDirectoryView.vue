<script setup lang="ts">
import { computed, ref } from "vue";

// import components
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import SliderMenu from "../components/SliderMenu.vue";

// impotrt type
import type { TravelPlace } from "../types/TravelPlace";

// import data
import TravelData from "../assets/data/travel_data.json";

const selectedCategoryId = ref<string>("all");

const filteredTravelData = computed<TravelPlace[]>(() => {
  if (selectedCategoryId.value === "all") {
    return TravelData;
  }

  return TravelData.filter(
    (item) => item.category.id === selectedCategoryId.value,
  );
});
</script>

<template>
  <div class="relative">
    <Navbar />

    <section class="pt-15 sm:pt-17 md:pt-21.25">
      <div class="bg-[#e5e7eb]">
        <div
          class="mx-auto flex w-full items-center gap-2 px-4 py-2.5 sm:px-8 lg:w-5xl xl:px-0"
        >
          <p class="text-sm">หน้าแรก</p>
          <p class="text-sm text-[#798097]">/</p>
          <p class="text-sm text-[#798097]">สถานที่เที่ยวหนองบัวลำภู</p>
        </div>
      </div>

      <div
        class="mx-auto min-h-screen w-full px-4 pt-6 pb-11 md:px-8 lg:w-5xl xl:px-0"
      >
        <div
          class="flex flex-col justify-between md:mb-11 md:flex-row md:gap-2"
        >
          <div>
            <h1 class="mb-2 text-[26px] font-medium md:text-[34px]">
              <span>สถานที่</span>
              <span class="text-[#E5607F]">เที่ยวหนองบัวลำภู</span>
            </h1>
            <p class="w-full text-[#798097] md:max-w-125">
              สัมผัสมนต์เสน่ห์กับหลากหลายที่เที่ยวหนองบัวลำภูที่ห้ามพลาด
              ไม่ว่าจะเป็นวัดโบราณแหล่งเรียนรู้วัฒนธรรมล้านนา
              หรือธรรมชาติอันร่มรื่น
            </p>
          </div>

          <div class="flex w-full items-end py-5 md:max-w-82 md:py-0">
            <div class="relative w-full">
              <input
                type="text"
                class="w-full rounded-3xl border border-[#E5E7EB] py-3 ps-3 pe-9 text-sm placeholder:text-[#506B7F] focus:outline-[#E5607F]"
                placeholder="ค้นหาชื่อสถานที่"
              />
              <div class="absolute inset-y-0 right-0 flex items-center pe-4">
                <i class="pi pi-search pl-1.5 text-[#062C49]"></i>
              </div>
            </div>
          </div>
        </div>

        <div>
          <SliderMenu @category-id="(id) => (selectedCategoryId = id)" />
          <div
            v-if="filteredTravelData.length !== 0"
            class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <a
              href="/"
              v-for="item in filteredTravelData"
              :key="item.id"
              class="relative h-62.5 rounded-lg"
            >
              <img
                :src="item.images[0]"
                :alt="item.name"
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <span
                  v-if="item.category.icon_url"
                  v-html="item.category.icon_url"
                >
                </span>
                <p class="text-xs">{{ item.category.label }}</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  {{ item.name }}
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">
                  {{ item.location.district }}
                </p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
          </div>
          <div
            v-else
            class="flex h-[70vh] w-full flex-col items-center justify-center"
          >
            <img src="../../public/img/no-data/no-data.svg" alt="No Data" />
            <p class="px-8 pt-6 pb-8 text-center text-sm text-[#788097]">
              ไม่พบข้อมูล
            </p>
          </div>

          <!-- มี items จำนวนมากกว่า 15 ชิ้น ถึงจะแสดง -->
          <!-- <div class="flex w-full items-center justify-center pt-11">
            <button
              class="rounded-full border border-[#E5607F] px-6 py-3 text-[#E5607F]"
            >
              ดูเพิ่มเติม
            </button>
          </div> -->
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>
