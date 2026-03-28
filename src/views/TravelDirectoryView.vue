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
          <SliderMenu />
          <div
            class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>

            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
            <a href="/" class="relative h-62.5 rounded-lg">
              <img
                src="https://travel-minio.lamphunpao.go.th/app-lpao-tourism-prod/small_180d6a0190d34fc1bf95428613b3e79e_2c65f98e78.webp"
                alt=""
                class="h-full w-full rounded-lg object-cover"
              />

              <div
                class="absolute top-4 flex items-center gap-1 rounded-r-full bg-white py-1 pr-3 pl-2 text-[#072B49]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-store-icon lucide-store"
                >
                  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
                  <path
                    d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
                  />
                  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
                </svg>
                <p class="text-xs">ร้านค้าและจุดบริการ</p>
              </div>

              <div class="absolute bottom-0 z-2 p-4">
                <p class="line-clamp-1 text-xl font-medium text-white">
                  ห้างสรรพสินค้าแจ่มฟ้า ช็อปปิ้งมอลล์
                </p>
                <p class="line-clamp-1 text-base text-[#BFC2CD]">เมืองลำพูน</p>
              </div>

              <div
                class="absolute bottom-0 h-[50%] w-full rounded-lg bg-linear-to-t from-black to-transparent"
              ></div>
            </a>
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
