<script setup lang="ts">
// import router
import { RouterView } from "vue-router";

// import components
import Navbar from "./components/Navbar.vue";
import Sidebar from "./components/Sidebar.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <Navbar />

  <main class="min-h-screen pt-15 sm:pt-17 md:pt-21.25">
    <RouterView />
    <Sidebar />
  </main>

  <Footer />
</template>
