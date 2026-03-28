<script setup lang="ts">
// import components
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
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
      <div class="min-h-screen">
        
      </div>
    </section>

    <Footer />
  </div>
</template>
