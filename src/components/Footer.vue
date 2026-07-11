<script setup lang="ts">
// import { RouterLink } from 'vue-router';
</script>
<template>
  <footer class="bg-[#C62761]">
    <div
      class="mx-auto flex w-full flex-col px-4 pt-5 pb-5 text-white sm:px-8 lg:w-5xl xl:px-0"
    >
      <img
        src="../../public/img/logo-nongbualamphu-white.png"
        alt="logo nongbualamphu"
        class="w-21.25"
      />

      <div class="flex flex-col gap-10 md:flex-row">
        <div class="flex flex-col justify-between">
          <p>
            จัดเต็มเส้นทางท่องเที่ยวในหนองบัวลำภู
            พร้อมเส้นทางแนะนำเพื่อการเดินทางที่ราบรื่น
            และสร้างความทรงจำสุดประทับใจที่ไม่มีวันลืม
          </p>

          <!-- <ul class="flex gap-2">
            <li>
              <RouterLink to="/travel-directory" class="hover:border-b">สถานที่เที่ยวหนองบัวลำภู</RouterLink>
            </li>
            <span>|</span>
            <li>
              <RouterLink to="/" class="hover:border-b">ข่าวสาร</RouterLink>
            </li>
          </ul> -->
        </div>

        <div class="flex flex-col gap-1">
          <p class="mb-2 text-lg font-medium">ติดต่อ</p>

          <span class="flex gap-2">
            <i class="pi pi-map-marker"></i>
            <p>
              6C3V+JCP 129 ถนนอนาลโย ตำบล หนองบัว อำเภอเมืองหนองบัวลำภู
              หนองบัวลำภู 39000
            </p>
          </span>

          <span class="flex items-center gap-2">
            <i class="pi pi-phone"></i>
            <p>042 311 072</p>
          </span>

          <span class="flex items-center gap-2">
            <i class="pi pi-envelope"></i>
            <p>admin@nongbualamphu.com</p>
          </span>
        </div>
      </div>

      <hr class="mt-10" />

      <div class="pt-5 text-sm text-[#e6e6e6]">
        <p>© 2025 การท่องเที่ยวหนองบัวลำภู. สงวนลิขสิทธิ์.</p>
      </div>
    </div>
  </footer>
</template>
