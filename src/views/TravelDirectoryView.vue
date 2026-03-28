<script setup lang="ts">
// import components
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import SliderMenu from "../components/SliderMenu.vue";  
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
                class="w-full rounded-3xl border border-[#E5E7EB] py-3 ps-3 pe-8 text-sm placeholder:text-[#506B7F] focus:outline-[#E5607F]"
                placeholder="ค้นหาชื่อสถานที่"
              />
              <div class="absolute inset-y-0 right-0 flex items-center pe-3">
                <i class="pi pi-search pl-1.5 text-[#062C49]"></i>
              </div>
            </div>
          </div>
        </div>

        <div>
          <!-- content -->
           <SliderMenu />
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>
