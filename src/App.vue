<script setup lang="ts">
import TravelDirectoryView from "./views/TravelDirectoryView.vue";

// import components
import Navbar from "./components/Navbar.vue";
import Sidebar from "./components/Sidebar.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <Navbar />

  <main>
    <TravelDirectoryView />
  </main>

  <Sidebar />
  <Footer />
</template>
